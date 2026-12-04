# Quantum Emma

Release-foundation baseline **5.6.0** for the checked-in Expo React Native, web UI, Electron, and Solidity sources.

This branch adds a reproducible contract check and release-metadata discipline. It does **not** claim that the repository currently contains a runnable root web or Electron product build.

## Current build surfaces

| Surface | Current evidence | Status |
| --- | --- | --- |
| Solidity contracts | Seven contracts, Hardhat config, fixtures, and tests at the repository root | Verified by the blocking `contracts` job in `.github/workflows/ci.yml` |
| Expo / React Native | `android/` source, manifest, and package metadata | Source present; a lockfile, EAS configuration, required assets, and service configuration must be completed before a release build |
| Web | React JSX page/component sources in `pages/` | Not independently buildable from this repository; root entrypoint, framework config, app dependencies, and `build` script are missing |
| Electron | `electron/main.js` and `electron/preload.js` | Source only; Electron/electron-builder package config and package assets are missing |
| Deployment | Vercel, Netlify, Docker, Azure, and GitHub examples under `deployment/` | Templates only until their target application/build is real |
| Design handoff | Color tokens and guidance in `design/` and `docs/DESIGN_HANDOFF.md` | Ready for Figma/Canva handoff; no external assets or tool-specific IDs are assumed |

The Base44 URL referenced by existing source files is an external deployment reference, not a build generated from this branch.

## Contract verification

The root `package.json` is the contract/release toolchain, not a web application manifest. Install only from its lockfile:

```bash
npm ci --ignore-scripts --no-audit --no-fund
npm run check:version
npm run contracts:compile
npm run contracts:test
```

These commands do not require deployment credentials. Remote networks receive no signer when `DEPLOYER_PRIVATE_KEY` is absent, and the deployment script exits before transacting. A real deployment still requires the explicitly documented testnet/mainnet credentials and a separate approval.

## Repository layout

```text
contracts/              Solidity sources, deployment script, and tests
android/                Expo/React Native source and metadata
pages/                  Standalone JSX page/component sources
electron/               Electron main/preload source only
design/tokens.json      Shared color-token handoff data
deployment/             Deployment templates and guides
scripts/check-version.js
                        Dependency-free release metadata check
```

## Release version

`VERSION` is the canonical product version. The checker validates the package, Expo, Electron, deployment, and release-workflow fields it owns. Android/iOS store counters are deliberately separate and are not rewritten as semantic versions.

```bash
node scripts/check-version.js
```

See [Versioning](docs/VERSIONING.md) before preparing a release. The release script is not run by contract CI and is not a substitute for reviewed release approval.

## Delivery notes

- [Build and deployment guide](BUILD_GUIDE.md)
- [Deployment readiness](deployment/README.md)
- [Roadmap](ROADMAP.md)
- [Figma / Canva handoff](docs/DESIGN_HANDOFF.md)

No production audit, deployment, store release, or external design delivery is represented as complete by this release-foundation slice.
