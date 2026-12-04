# Enterprise Release Checklist

## Available foundation

- [x] `VERSION` is canonical release metadata.
- [x] The lockfile-backed Hardhat install, compile, and test commands are committed.
- [x] The contract job is blocking and secret-free.
- [x] Remote deployment has no fallback private key.
- [ ] Independent contract audit evidence is attached.

## Required before enabling a deployment

- [ ] Add and verify a real web application package and build output.
- [ ] Add a committed Expo lockfile, EAS profile, referenced assets, and signing ownership.
- [ ] Add Electron dependencies, packaging config, renderer target, and packaging assets.
- [ ] Replace Docker/Azure/Vercel/Netlify template assumptions with verified commands.
- [ ] Configure credentials in the target secret manager; never in the repository.
- [ ] Review all environment ownership and obtain deployment approval.

## Contract deployment dry gate

```bash
npm ci --ignore-scripts --no-audit --no-fund
npm run check:version
npm run contracts:compile
npm run contracts:test
```

These commands do not deploy. `DEPLOYER_PRIVATE_KEY` is intentionally absent for CI and local verification.
