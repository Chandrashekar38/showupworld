# ShowUpWorld public release
Release hostname: `https://app.showupworld.com/`. The apex and email settings are not part of this change.

## What changed
- Guests can start immediately without an email or invite. A private Guest ID restores saved goals on another browser.
- Multiple goals and flexible durations, check-in history, and comeback badges.
- Optional email-code account with private profile and photo, plus guest-to-account badge claiming.
- Feedback stays in the app; a name is optional and feedback is not connected to a guest or account identity.
- Core application and checks are in `releases/web/`. Existing GitHub Pages files are retained as fallback.

## Build and verification
With Node 22.13 or later, from `releases/web` run:
```sh
node sites/build.mjs
node --test sites/sites.test.mjs cf/beta-jwt.test.mjs cf/worker.test.mjs
```
Coverage includes real-preview email sign-in, account-session boundaries, HTTPS-origin checks, profile and badge isolation, durable guest goals, and anonymous feedback. Actual email-code sign-in was verified in the isolated preview, not as part of the automated test command.

## Hosting and rollback
The new backend is hosted separately from the static GitHub Pages fallback. The custom `app` subdomain points at the new managed host; production credentials, verification values, and data are not stored in this repository. If rollback is required, restore the prior `app` CNAME to `chandrashekar38.github.io.` and confirm the previous app over HTTPS after DNS updates. Do not change the apex, other subdomains, mail records, or the old auth project. Do not delete old progress or account records to roll back. Experiences may differ between the old and new hosts while cached DNS changes expire.
