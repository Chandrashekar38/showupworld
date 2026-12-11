# Contributing
1. Open an issue describing the problem, expected behavior and how to verify the change.
2. Create a focused branch such as `feature/weekly-goals`. Run `npm test`, and use the local server to try the flow affected by the change.
3. Open a pull request with what changed, verification steps and screenshots for user-facing layout changes. Update the roadmap or changelog and describe storage migrations, if any.
4. Merge after review and a passing check. Do not put secrets, private user data, or credentials in issues, test fixtures or commits.

For new streak or comeback behavior, change `core.js` and add a test before wiring up the interface. For fixes, include the edge case that would have caught the bug.

