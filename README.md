# ShowUpWorld
A small habit tracker with a different question: **after a missed day, how soon do you return?**

## What works
- One 30-day goal, daily check-ins and a rolling activity view.
- Two-day comeback measurement and non-cash streak badges at 3, 7, 14 and 30 days.
- Optional badge sharing by native share sheet, PNG download or caption copy. Nothing is posted automatically.
- Sample mode starts one day after a miss so visitors can try a comeback without creating a goal. Sample badge images say DEMO.

## Run locally
Requires Node.js 22+ for tests and Python 3 for the optional local server. No dependencies, accounts, backend, or API keys.

```sh
npm test
python3 -m http.server 4173
```

Open http://localhost:4173. Use a local server, not a file:// tab: this repository uses JavaScript modules.

## Find your way around
- `index.html`: page structure and copy.
- `styles.css`: responsive design.
- `core.js`: goal dates, comeback calculation and badge definitions.
- `app.js`: interface, browser storage and badge sharing.
- `core.test.js`: milestone and comeback rules.
- [Product notes and roadmap](PRODUCT.md) · [Architecture and data](ARCHITECTURE.md) · [Deploy and roll back](DEPLOYMENT.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

Personal goals and check-ins are stored on the device and do not sync. The public beta does not accept payments or issue cash rewards. This repository intentionally contains no user accounts, analytics or customer data.

