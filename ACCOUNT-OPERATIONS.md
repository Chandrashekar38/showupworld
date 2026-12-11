# ShowUpWorld account operations

## What shipped
On [the live site](https://app.showupworld.com/), visitors may create an account, sign in with an emailed code, or continue as guests. Guest goals, check-ins, and badges **stay in that browser**; signing in does not upload or sync them. The account page includes the privacy notice and self-serve deletion. No payments, reward fulfillment, or friend challenges are part of this release.

## Components and configuration
| Component | Responsibility | Where to change it |
| --- | --- | --- |
| GitHub Pages | Serves the guest tracker and account page over HTTPS from `main` | Repo Pages settings; leave the root site and DNS untouched when updating files |
| Supabase Auth | Account identity, session, one-time codes, and auth rate limits | Project → Authentication → Emails, Rate Limits, URL Configuration, and Attack Protection |
| Resend | Transactional delivery from `login@auth.showupworld.com` | Resend domain and sending logs; credential scoped to the sending subdomain |
| Cloudflare Turnstile | Screens code requests without adding a check to the guest tracker | Managed widget for `app.showupworld.com`; matched secret stored in Supabase |
| Supabase Edge Function | `delete-account` independently checks the session and fresh code, then deletes only that user | Edge Functions → `delete-account`; source ships in the release archive |

GoDaddy has only the dedicated Resend records under `auth.showupworld.com` for this integration. Do not modify apex or app hosting records during sender troubleshooting. Only the project URL, publishable key and Turnstile site key belong in browser code. Never commit any SMTP password, Turnstile secret, service-role credential, one-time code, or test user's email.

## Sign-up, sign-in, and deletion
1. A visitor enters an email and completes the verification check if shown. Create mode can create an account; Sign in mode cannot.
2. Supabase sends a one-time email code through Resend. Both the signup and sign-in templates render the code (not a sign-in link).
3. After confirming the code, the browser stores the account session separately from guest progress. Guest tracking does not need an account.
4. Deletion requires a signed-in account, a fresh eight-digit code sent to that account's verified email, and explicit confirmation. The endpoint determines the target from the validated session, not from a client-submitted email or user ID. A successful operation clears the account session; it leaves guest data intact. Deletion does not recall old email or guarantee immediate removal from provider logs/backups.

## Build and release
- Start with [the release notes and source archive](ACCOUNT-RELEASE.md). Extract the client and server source into a staging directory; run `npm ci`, `npm test` and `npm run build:auth`.
- Bundle the client into `account.html` following the release instructions. Keep the guest script and guest storage format unchanged when changing auth-only features.
- Review the diff, deploy through GitHub Pages and verify the HTTPS hostname after the deployment job succeeds. Add public entry links only after the account page is reachable.
- Verify signing up with a consented disposable inbox, sign-out and return sign-in, rejection without the bot check, invalid/expired code behavior, and deletion of the disposable account only. Keep a saved Day 1 check-in and confirm it remains after account activity. Check the account links and error/guest paths on mobile and desktop.

## Troubleshooting and rollback
- **Verification didn’t load:** Check the Turnstile widget hostname and recent configuration, plus script load and callback errors. A reload can clear an expired check. Never disable server-side protection just to get through QA.
- **No email:** Check the Supabase Auth error and Resend delivery log for the same request. If it reached Resend, check delivery status and spam; if not, check verification, account mode, rate limits, sender verification, and the scoped SMTP credential. Avoid repeated sends while a request is still pending.
- **Deletion did not confirm:** Check the Edge Function and Auth results before retrying. If the account still exists, sign in and request a new code. Never manually delete a regular account to test the flow.
- **Roll back signup:** Disable new user signup in Supabase and remove the create-account link while keeping sign-in and deletion available for existing users. If the homepage regresses, revert the homepage commit; do not clear browser storage or change the guest key. Roll back only the affected component and verify the live result.

## References
[Supabase email delivery](https://supabase.com/docs/guides/auth/auth-smtp) · [Supabase bot protection](https://supabase.com/docs/guides/auth/auth-captcha) · [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/)
