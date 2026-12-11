# Release & rollback
## GitHub Pages
Publish from `main` → `/(root)` in Settings → Pages. GitHub Actions runs the tests on pull requests and pushes. Merge only after tests pass. Publication status is visible under Actions and on the Pages settings screen.

## Custom domain
Use the domain confirmed in Settings → Pages. The apex and `www` should both reach the site when configured. Verify domain ownership in GitHub Pages before moving DNS. Preserve unrelated records, especially MX/TXT and other subdomains; export or record current DNS values before changing service records. Follow [GitHub's custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) and confirm certificate issuance before enabling Enforce HTTPS. Never commit DNS verification tokens, credentials or private account screenshots to this repository.

## Release checks
1. `npm test` passes; confirm the intended commit is deployed.
2. Open the site on mobile and desktop. In sample mode tap **I showed up**, open the Comeback badge and inspect the PNG.
3. Enter a test goal on a separate browser profile; reload and verify persistence.
4. Open the primary domain and its `www` counterpart. Confirm HTTPS and expected redirects.

## Rollback
Revert the release commit with a new commit and let Pages republish. Avoid resetting shared history. Revert DNS to its backed-up values only if the domain migration itself must be rolled back; allow time for DNS caches. Record release and rollback notes in the changelog.

