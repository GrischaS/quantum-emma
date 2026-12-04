#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const versionPath = path.join(root, "VERSION");
const semverPattern = /^\d+\.\d+\.\d+$/;

function filePath(relativePath) {
  return path.join(root, relativePath);
}

function read(relativePath) {
  const absolutePath = filePath(relativePath);
  if (!fs.existsSync(absolutePath)) {
    throw new Error(`${relativePath} is missing`);
  }
  return fs.readFileSync(absolutePath, "utf8");
}

function readJson(relativePath) {
  try {
    return JSON.parse(read(relativePath));
  } catch (error) {
    throw new Error(`${relativePath} is not valid JSON: ${error.message}`);
  }
}

function writeJson(relativePath, value) {
  fs.writeFileSync(filePath(relativePath), `${JSON.stringify(value, null, 2)}\n`);
}

function replaceRequired(relativePath, pattern, replacement) {
  const source = read(relativePath);
  if (!pattern.test(source)) {
    throw new Error(`${relativePath} does not contain the expected version field`);
  }
  pattern.lastIndex = 0;
  fs.writeFileSync(filePath(relativePath), source.replace(pattern, replacement));
}

function currentVersion() {
  const version = read("VERSION").trim();
  if (!semverPattern.test(version)) {
    throw new Error(`VERSION must be a semantic version (x.y.z), received "${version}"`);
  }
  return version;
}

function validate(version) {
  const errors = [];
  const check = (label, actual) => {
    if (actual !== version) errors.push(`${label}: expected ${version}, found ${actual}`);
  };

  const rootPackage = readJson("package.json");
  check("package.json version", rootPackage.version);

  if (fs.existsSync(filePath("package-lock.json"))) {
    const lock = readJson("package-lock.json");
    check("package-lock.json version", lock.version);
    check("package-lock.json root package version", lock.packages?.[""]?.version);
  } else {
    console.warn(
      "package-lock.json is missing; the CI install will generate one."
    );
  }

  const androidPackage = readJson("android/package.json");
  check("android/package.json version", androidPackage.version);

  const androidApp = readJson("android/app.json");
  check("android/app.json expo.version", androidApp.expo?.version);
  check("android/app.json expo.extra.version", androidApp.expo?.extra?.version);

  const electronMain = read("electron/main.js").match(
    /const APP_VERSION\s*=\s*"([^"]+)"/
  );
  check("electron/main.js APP_VERSION", electronMain?.[1]);

  const electronPreload = read("electron/preload.js").match(
    /\bversion:\s*"([^"]+)"/
  );
  check("electron/preload.js version", electronPreload?.[1]);

  const vercel = readJson("deployment/vercel.json");
  check("deployment/vercel.json REACT_APP_VERSION", vercel.env?.REACT_APP_VERSION);

  const netlifyVersion = read("deployment/netlify.toml").match(
    /REACT_APP_VERSION\s*=\s*"([^"]+)"/
  );
  check("deployment/netlify.toml REACT_APP_VERSION", netlifyVersion?.[1]);

  const releaseDefault = read(".github/workflows/release-notes.yml").match(
    /default:\s*"v([^"]+)"/
  );
  check(".github/workflows/release-notes.yml default tag", releaseDefault?.[1]);

  if (errors.length) {
    console.error(`Version mismatch with VERSION=${version}:`);
    for (const error of errors) console.error(`  - ${error}`);
    process.exitCode = 1;
    return false;
  }

  console.log(`Version metadata is consistent with VERSION=${version}.`);
  return true;
}

function writeVersion(version) {
  if (!semverPattern.test(version)) {
    throw new Error(`New version must be a semantic version (x.y.z), received "${version}"`);
  }

  fs.writeFileSync(versionPath, `${version}\n`);

  const rootPackage = readJson("package.json");
  rootPackage.version = version;
  writeJson("package.json", rootPackage);

  if (fs.existsSync(filePath("package-lock.json"))) {
    const lock = readJson("package-lock.json");
    lock.version = version;
    if (lock.packages?.[""]) lock.packages[""].version = version;
    writeJson("package-lock.json", lock);
  }

  const androidPackage = readJson("android/package.json");
  androidPackage.version = version;
  androidPackage.description = androidPackage.description.replace(
    /v\d+\.\d+(?:\.\d+)?/,
    `v${version}`
  );
  writeJson("android/package.json", androidPackage);

  const androidApp = readJson("android/app.json");
  androidApp.expo.version = version;
  androidApp.expo.extra.version = version;
  writeJson("android/app.json", androidApp);

  replaceRequired(
    "electron/main.js",
    /(const APP_VERSION\s*=\s*")[^"]+(")/,
    `$1${version}$2`
  );
  replaceRequired(
    "electron/preload.js",
    /(\bversion:\s*")[^"]+(")/,
    `$1${version}$2`
  );

  const vercel = readJson("deployment/vercel.json");
  vercel.env.REACT_APP_VERSION = version;
  for (const rule of vercel.headers || []) {
    for (const header of rule.headers || []) {
      if (header.key === "X-Powered-By") {
        header.value = header.value.replace(
          /Quantum Emma v[^ ]+/,
          `Quantum Emma v${version}`
        );
      }
    }
  }
  writeJson("deployment/vercel.json", vercel);

  replaceRequired(
    "deployment/netlify.toml",
    /(REACT_APP_VERSION\s*=\s*")[^"]+(")/,
    `$1${version}$2`
  );
  replaceRequired(
    "deployment/netlify.toml",
    /(Quantum Emma v)[^ "]+/,
    `$1${version}`
  );
  replaceRequired(
    ".github/workflows/release-notes.yml",
    /(default:\s*"v)[^"]+(")/,
    `$1${version}$2`
  );
}

try {
  if (process.argv[2] === "--write") {
    if (!process.argv[3]) throw new Error("Usage: check-version.js --write x.y.z");
    writeVersion(process.argv[3]);
  }
  validate(currentVersion());
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
