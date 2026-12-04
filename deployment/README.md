# Deployment Readiness

This directory contains examples, not evidence of a completed deployment pipeline.

## Verified release foundation

Only the Hardhat contract workflow is currently backed by a committed package and lockfile:

```bash
npm ci --ignore-scripts --no-audit --no-fund
npm run check:version
npm run contracts:compile
npm run contracts:test
```

The `contracts` job in `.github/workflows/ci.yml` makes these steps blocking and supplies no deployment secrets.

## Current deployment templates

| Template | Missing prerequisite |
| --- | --- |
| `vercel.json` / `netlify.toml` | A real root web app with an install/build/output contract |
| `Dockerfile` / `docker-compose.yml` | A real packaged web application and matching runtime |
| `azure-pipelines.yml` | The same real application plus reviewed Azure resources |
| Electron workflow | Root/electron package configuration and a verified web target |
| Android deployment claims | Android lockfile, EAS profile, assets, service files, and signing ownership |
| Sepolia/mainnet scripts | Dedicated RPC/signer/verification credentials and explicit deployment approval |

Do not infer successful builds from the presence of a JSX file or deployment YAML.

## Deployment credentials

Compile and tests do not require `.env`. Remote deployment requires a dedicated, non-zero 32-byte `DEPLOYER_PRIVATE_KEY` with a `0x` prefix. The checked-in example leaves this value blank. Keep `.env`, RPC credentials, signing keys, provider tokens, and store credentials out of version control.

No deployment is performed by the release-foundation check.
