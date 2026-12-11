# Architecture & data
Static HTML, CSS and native JavaScript modules. There is no build step or application server. This keeps hosting inexpensive and deployments reversible.

- `core.js` contains testable rules without browser dependencies.
- `app.js` handles rendering, browser storage, download and optional native file share.
- `styles.css` handles responsive layout and keyboard focus styles.

Personal check-ins live in localStorage under `showupworld.v1`: `name` (goal text), `start` (day number derived from the user's local calendar), and `logs` (day index mapped to `done` or `missed`). Sample state is independent and resets on reload. Clearing site data removes the personal goal. Moving to a new origin does not migrate localStorage. Treat any incompatible storage format as a migration and bump its version.

Badges are computed from past check-ins, not persisted separately. An exported PNG contains the badge, product name and DEMO label (sample mode only), not the goal text, dates, user identity or check-in history. Browser sharing is optional and device-dependent; PNG download is the fallback. A self-reported badge is not independently verified.

