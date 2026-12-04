# Deployment Build Guide

See [the root build guide](../BUILD_GUIDE.md) for the authoritative command set.

## Current build contract

The only locally reproducible build/test slice is the Hardhat contract toolchain:

```bash
npm ci --ignore-scripts --no-audit --no-fund
npm run check:version
npm run contracts:compile
npm run contracts:test
```

## Not currently buildable here

- The checked-in `pages/` directory has no root web entrypoint, framework configuration, or `build` script.
- Expo has no committed lockfile/EAS profile and references assets and service configuration not present in the checkout.
- Electron has no committed package or electron-builder configuration.
- Docker, Azure, Vercel, and Netlify assume a packaged web target that is not present.

Treat their files in this directory as planning inputs. Add and verify the owning build configuration before enabling a deployment command.
