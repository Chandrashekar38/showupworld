# Optional email-code accounts
- Home: `index.html`. The account links are plain HTML; the guest tracker and browser data format are unchanged.
- Account: `account.html` is a self-contained release build. The versioned source snapshot is in `showupworld-account-source.zip` (client, deletion function, tests, and dependency lockfile).
- Release checks: email signup and return sign-in, Turnstile rejection without proof, fresh-code test-account deletion, and guest-state regression. Only public identifiers are in the browser. Resend and Turnstile secrets stay in Supabase. No personal test address is distributed.
- Account deletion validates the current signed-in email with a fresh eight-digit code. It removes the active account without clearing local guest progress.
- For a client rebuild, extract the source, run `npm ci` and `npm run build:auth`, then bundle `account.js` with esbuild as a minified browser ESM module and inline it in the account HTML in place of the module script tag. The hosted Edge Function uses the source under `supabase/functions/delete-account`.
- Rollback: remove the homepage account links or restore the prior page, keeping the guest `app.js` and its storage key unchanged. Do not remove a working deletion path for existing accounts during a signup rollback.
