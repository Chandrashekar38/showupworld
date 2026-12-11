# Comeback dashboard redesign

## Changes
- Evergreen and lime theme, responsive hero, stronger check-in controls and readable section hierarchy.
- More distinct activity states and badge cards, with larger form and share-dialog controls.
- Shared styling for the account page and explicit destructive styling for permanent deletion.
- No changes to tracking calculations, choice of authentication method, badge rendering, deletion endpoint, or the guest storage key.

## Verification
- Seven existing repository tests passed, including the saved Day 1 guest check-in.
- Checked desktop and a 390px-wide preview. The measured layouts did not overflow horizontally, and the primary guest control was 45px tall.
- On desktop, logged a demo comeback, opened the earned badge dialog, and confirmed the demo PNG and caption controls. Returned to the original saved goal without touching its data.
- The previous end-to-end account and deletion test remains applicable: this release changes account styling only and does not change the account bundle or service settings.

## Maintenance and rollback
- `index.html` is the homepage and dashboard shell; `showup-design.css` defines shared design tokens, responsive grids, component styles, and focus states. `styles.css` points existing account pages to the shared stylesheet.
- Preview pages are unlinked and noindex. They share local guest data on the same origin, so use sample mode for non-destructive smoke tests.
- If the visual rollout regresses, revert the homepage and stylesheet changes together. Keep `app.js`, `core.js`, the guest key, and the account backend unchanged.
