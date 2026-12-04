# Build Guide — Quantum Emma 5.6.0

## What can be built and verified now

### Smart contracts

From the repository root:

```bash
npm ci --ignore-scripts --no-audit --no-fund
npm run check:version
npm run contracts:compile
npm run contracts:test
```

The build uses the committed root `hardhat.config.js`. Local `hardhat` tests use generated local accounts. Remote networks have an empty signer list unless a valid, non-zero `DEPLOYER_PRIVATE_KEY` is supplied.

Do not deploy while preparing the release foundation. When deployment is separately approved:

```bash
npx hardhat run contracts/deploy/deploy.js --network sepolia
```

The script fails before transacting when a remote signer is missing.

## Surfaces that are source-only

### Web

`pages/*.jsx` are component/page sources, but this repository has no root web entrypoint, Vite/Next configuration, or `build` script. Consequently, `npm run build` and a Vercel/Netlify build cannot be claimed or run until a real web package is added.

The Vercel and Netlify files under `deployment/` are inactive templates for a future target.

### Expo / React Native

The `android/` directory contains Expo/React Native source, but it still needs:

- a committed dependency lockfile;
- `eas.json` or equivalent reviewed build profiles;
- referenced app icons/splash assets and `google-services.json`;
- verified iOS and Android signing/store configuration.

Until then, its `expo` and EAS commands are source-development commands, not release evidence.

### Electron

`electron/main.js` and `electron/preload.js` are packaging inputs only. There is no committed Electron or electron-builder manifest, no packaged renderer, and no build icon. A future build must first select the verified web artifact and add those files.

### Docker / Azure

`deployment/Dockerfile`, `docker-compose.yml`, and Azure examples assume a web application shape that is not present. Do not run them as release builds for this checkout.

## Version and design checks

```bash
node scripts/check-version.js
```

See [Versioning](docs/VERSIONING.md) and [Figma / Canva handoff](docs/DESIGN_HANDOFF.md).
