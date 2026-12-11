# Proposed ShowUpWorld UX redesign

**Status: first visual release implemented.** The redesigned homepage, dashboard and shared controls are live. The remaining roadmap items are candidates, not promises. See [the implementation notes](DESIGN-RELEASE.md) for verification and rollback.

## Product direction
ShowUpWorld is a comeback tracker: help someone take the next small step after a missed day. Preserve the 30-day goal, two-day comeback measurement, earned badges, optional sharing, and activity history. No sign-in wall, no new cloud sync, and no automatic posting. Keep money, shipping, and social features out of this redesign.

## Recommended order
| Priority | Work | What should be true afterward |
| --- | --- | --- |
| 1 | Audit button and link visibility | Primary, secondary, text and destructive actions are visibly distinct. Focus, hover, pressed, disabled and loading states remain clear. No clipped or overlapping controls. |
| 2 | Improve the first visit and guest return | The hero quickly explains a comeback and offers clear next steps. Existing guest progress reopens on the same browser. Demo actions are clearly labeled and do not modify a personal goal. |
| 3 | Clarify goals, comeback rate and history | One next action is obvious. Explain the return window and distinguish empty or unresolved comeback history from a zero rate. Make day and check-in state readable without relying on color alone. |
| 4 | Improve badges and sharing | Earned and locked badges are readily distinguishable. The native share, PNG download and caption-copy paths still work; demo images remain labeled and personal details stay out of shared art. |
| 5 | Refine account and responsive layouts | Guest, signup, and sign-in options stay accessible; code, verification, failure and deletion states are plainly labeled. Test narrow phones as well as desktop. |

## Acceptance checks
- Audit the live entry points before editing and capture the intended before/after desktop and mobile states.
- Test keyboard navigation, visible focus, accessible labels and contrast, comfortable touch targets, and reduced motion. No horizontal scrolling or overlapping text on narrow phones.
- Run the guest and comeback regression tests. Confirm a saved check-in, earned badges, and current goal survive a refresh and account sign-in/sign-out.
- Exercise both account flows, recovery from a wrong code, and self-serve deletion using only a disposable account. Verify no data loss, no new browser errors, and no hidden dependency on account setup for guest use.
- Provide a short change summary, screenshots or preview, regression results, and a rollback plan before merging.
