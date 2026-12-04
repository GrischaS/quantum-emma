# Versioning

`VERSION` is the canonical release version. The existing value, `5.6.0`, is retained; the alignment work does not invent a new product version.

## Checked metadata

`node scripts/check-version.js` validates:

- root `package.json` and `package-lock.json`;
- Android package and Expo marketing versions;
- Electron main/preload versions;
- Vercel and Netlify `REACT_APP_VERSION` values;
- the release-notes workflow's default tag.

Android `versionCode` and iOS `buildNumber` are store install counters. They intentionally are not derived from semver and are not rewritten by the checker. UI comments, historical documents, and future roadmap labels are not authoritative release metadata.

## Preparing a later version

Run the release script only with review and release approval:

```bash
./scripts/release.sh patch "Reviewed release message"
```

It validates the old metadata, updates all checked fields through `scripts/check-version.js --write`, validates again, commits, tags, and pushes. This agent did not run that script or create release state.
