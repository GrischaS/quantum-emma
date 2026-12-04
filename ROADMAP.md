# Quantum Emma Roadmap

The checked-in release baseline is **5.6.0** (`VERSION`). This roadmap separates repository capabilities from future product milestones.

## Enabled by the release-foundation slice

- [x] Checked-in Hardhat toolchain with a lockfile-backed install command.
- [x] One blocking, secret-free contract job that installs, checks version metadata, compiles, and runs the existing test suite.
- [x] Remote deployment configuration that has no fallback private key.
- [x] Canonical version and scoped metadata validation.
- [x] Honest build-surface and design handoff documentation.

## Existing source surfaces

### Solidity

- Seven contract sources and deployment code are present.
- Contract tests are runnable locally and in CI.
- A passing test suite is not an external security audit.
- Testnet/mainnet deployment and contract verification remain manual, credentialed steps.

### Expo / React Native

- Six screens, navigation, and hooks are present.
- Verification is not yet reproducible from a committed Android lockfile.
- Required app assets, EAS build profiles, signing setup, and store-service files must be supplied or intentionally removed from the manifest.

### Web

- Standalone JSX pages and components are present.
- A root web entrypoint, package manifest, framework configuration, and web dependency set are missing.
- Vercel/Netlify files are templates and must not be treated as proof of a root `npm run build`.

### Electron

- Secure main/preload source is present.
- Electron dependencies, electron-builder configuration, icons, and packaging scripts are missing.

## Planned next delivery steps

1. Establish a real root web application boundary or move the current page sources into the framework that owns them.
2. Add lockfile-backed Expo dependencies and make EAS/native assets release reproducible.
3. Add an Electron package/build configuration against a verified web target.
4. Add signed deployment workflows only after build artifacts and environment ownership are reviewed.
5. Commission an independent smart-contract audit before mainnet release claims.
6. Add WalletConnect/on-chain integrations without embedding provider or signing secrets in client code.

## Release policy

Run `node scripts/check-version.js` before release preparation. Any broader deployment, store packaging, token launch, exchange listing, or compliance milestone remains unverified until its artifact and operating evidence are committed or independently reviewed.
