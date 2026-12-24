<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Photograph publication standard

Every catalogue photograph, cover and thumbnail must fill its image area edge to edge. Use clean originals with no embedded frames, blank bands, or transparent edges. Look at the actual crops on mobile and desktop before publishing every new or replacement image.

If an edge defect is visible, use a crop permitted by the licence or choose another photograph before publication. Keep the subject legible and preserve the photo credit and source link. Use the shared ratios in src/styles/tokens.css for new surfaces. Cards use 3:2, small side thumbnails 1:1, guide covers 5:4 and wide editorial leads 16:9. Preserve the full photograph in the viewer. Use the same 5:4 frame for every guide regardless of source orientation. Adjust the focal point instead of overriding a guide’s dimensions. Record subject positions by image path in src/lib/photo-focus.ts. Link the credit separately from the photograph, allow the full name to wrap and keep the source accessible on touch and keyboard.

Run `EA_TEST_URL=http://127.0.0.1:3100 node scripts/photo-layout-audit.mjs` against the local production build to check image frames, credits and overflow at phone, tablet and desktop widths. This complements visual inspection.

When homepage photographs rotate, keep the current frame visible until the incoming photographs have loaded.

## Before commissioning guides

Follow [the EA preselection process](docs/ea-preselection.md) before writing. Count only candidates with a verified visitor action, distinct sources, duplicate review and a visually approved photograph. Carry holds forward with the specific missing evidence. Keep publication separate from preselection.
