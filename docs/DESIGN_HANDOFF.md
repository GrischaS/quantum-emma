# Figma / Canva Design Handoff

`design/tokens.json` is the portable handoff baseline. Its values were extracted from the shared `Q` color palette already present in the web and Expo sources.

## Figma

1. Import the JSON with the team's token/variables workflow, or manually create semantic color variables from its names.
2. Keep component names and semantic tokens stable; do not couple application code to generated Figma node IDs.
3. Handoff screenshots, component behavior, variants, responsive states, and accessibility notes with the token file.
4. Treat editable source designs as the design-system authority and record component-to-code decisions in a reviewable document.

## Canva

1. Create a Brand Kit palette from the documented hex values.
2. Use only authorized, user-supplied logos, images, and templates.
3. Export editable source files where possible; retain PNG/PDF only as review references.
4. Canva asset IDs are account-specific and are intentionally not fabricated or committed here.

## Contract with engineering

- Token changes need review in both Expo and web implementations.
- Any dark/light or accessibility mode should be represented semantically, not by replacing token files with tool-specific names.
- No Figma frame, Canva design, or media asset is assumed to exist unless an exact reference is supplied.
