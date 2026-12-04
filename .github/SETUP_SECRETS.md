# GitHub Secrets Setup Guide
## Required only for separately approved deployments

### Add secrets at:
https://github.com/GrischaS/quantum-emma/settings/secrets/actions

## Vercel Secrets
VERCEL_TOKEN      -> https://vercel.com/account/tokens
VERCEL_ORG_ID     -> Vercel Team Settings > General
VERCEL_PROJECT_ID -> Vercel Project Settings > General

## Netlify Secrets
NETLIFY_AUTH_TOKEN -> https://app.netlify.com/user/applications/personal-access-tokens
NETLIFY_SITE_ID   -> Netlify Site Settings > General

## Deployment readiness

The checked-in CI contract job is secret-free. Vercel/Netlify deployment remains
disabled from a release-verification perspective until a real root web build
package is added. The presence of `deployment/vercel.json` or
`deployment/netlify.toml` is not build evidence.

## How to connect Vercel
After a real root web package/build is committed and reviewed, configure the
Vercel project to match that package and copy the project and org IDs.

## How to connect Netlify
After a real root web package/build is committed and reviewed, configure Netlify
to the verified build command/output and copy the site ID.

(c) 2026 Grigori Saks - Enterprise v5.6.0
