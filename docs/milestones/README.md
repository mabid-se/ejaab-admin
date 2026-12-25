# Milestones: ejaab-admin

One file per milestone. Read only the one you are working on, plus the files it lists.
Every slice starts with a spec in `docs/specs/` that the owner approves.

| Phase | Milestone | File | Slices | Outcome |
|---|---|---|---|---|
| A. Foundation | M1 | `M1-foundation-and-access.md` | 6 | Staff can log in safely; settings and audit log work |
| B. Trusted profiles | M2 | `M2-profiles-and-representatives.md` | 1 | Staff can manage the option lists |
| B. Trusted profiles | M3 | `M3-verification-and-approval.md` | 6 | Officers verify IDs and moderators approve profiles |
| C. Meeting and talking | M6 | `M6-chat.md` | 1 | Moderators review uncertain chat images |
| D. Safe and live | M7 | `M7-safety-and-data-lifecycle.md` | 6 | Reports, enforcement, appeals and safe deletion |
| D. Safe and live | M8 | `M8-launch-readiness.md` | 3 | Dashboard ready for real staff and real users |

M4 and M5 have no admin work.
Milestone numbers and slice IDs are the same in all four projects.

## How these files fit with the others

- These files are this project's plan: which slices exist, their build order, the main rules and the acceptance criteria. They are written by hand.
- The owner's `DELIVERY_PLAN.md` in `ejaab-requirements` stays the master list for all four projects. When a slice changes there, update it here too. `sync-docs.mjs` warns when a slice is missing on either side, but not when only the wording changed.
- The text in square brackets after a slice is its feature number and that feature's decisions.
- `docs/PROGRESS.md` records what is done and what is next.
- "Open points" are gaps for the owner to decide. They are not approved work.

## Which repository goes first

`ejaab-api` leads, one slice at a time. A slice marked "needs `ejaab-api`" can start once its endpoints are in `../ejaab-api/openapi.yaml`.
