# Phases and Milestones: ejaab-admin

**Phase → milestone → slice.** This page shows the phases and milestones. Open a milestone file to see its slices.
Read only the milestone you are working on, plus the files it lists. Every slice starts with a spec that the owner approves (`docs/prompts/README.md`).

## P0: Technical design and setup

M0, setup. Follow `docs/SETUP.md`.

## P1: Mobile MVP, marketing site and admin

Launch the mobile apps in Pakistan with full trust, privacy and safety.

| Milestone | Slices here | File |
|---|---|---|
| M1: Foundation and Access | 7 | [M1-foundation-and-access.md](M1-foundation-and-access.md) |
| M2: Profiles and Representatives | 1 | [M2-profiles-and-representatives.md](M2-profiles-and-representatives.md) |
| M3: Verification and Approval | 8 | [M3-verification-and-approval.md](M3-verification-and-approval.md) |
| M4: Discovery and Matching | none | |
| M5: Invitations and Connections | none | |
| M6: Chat | 1 | [M6-chat.md](M6-chat.md) |
| M7: Safety, Moderation and Data Lifecycle | 7 | [M7-safety-and-data-lifecycle.md](M7-safety-and-data-lifecycle.md) |
| M8: Launch Readiness | 4 | [M8-launch-readiness.md](M8-launch-readiness.md) |

## P2: User web app

The same features at ejaab.app, using the same API.

| Milestone | Slices here | File |
|---|---|---|
| M9: Web Foundation and Access | none | |
| M10: Web Profiles, Representatives and Verification | none | |
| M11: Web Discovery and Invitations | none | |
| M12: Web Chat | none | |
| M13: Web Launch | none | |

## P3: Before the free year ends

Paid plans are live before the 12 free months end, plus the features left out of the MVP.

| Milestone | Slices here | File |
|---|---|---|
| M14: Monetization | 2 | [M14-monetization.md](M14-monetization.md) |
| M15: Deferred Features | 1 | [M15-deferred-features.md](M15-deferred-features.md) |
| M16: New Market Readiness | 2 | [M16-new-market-readiness.md](M16-new-market-readiness.md) |

**Deadline:** M14 must be live before the free year ends (DEC-113).

## P4: Growth

Richer communication, more languages and markets.

| Milestone | Slices here | File |
|---|---|---|
| M17: Richer Engagement | none | |
| M18: Reach | none | |

## P5: Future

Ideas that need legal review or proof first.

| Milestone | Slices here | File |
|---|---|---|
| M19: Future Ideas | 2 | [M19-future-ideas.md](M19-future-ideas.md) |

Total here: 35 slices. Plans for P3 to P5 may change after launch.

## How these files fit with the others

- These files are this project's plan. They are written by hand.
- `DELIVERY_PLAN.md` in `ejaab-requirements` is the master for all four projects and shows every phase, milestone and slice in one place. When a slice changes there, update it here too. `sync-docs.mjs` warns when a slice is missing on either side, but not when only the wording changed.
- Milestone numbers and slice IDs are the same in all four projects.
- The text in square brackets after a slice is its feature number and that feature's decisions.
- ✅ after a slice ID means the slice is done in this project. Keep it after the ID: `sync-docs.mjs` needs the ID to come first.
- `docs/PROGRESS.md` records what is done and what is next.
- "Open points" are for the owner to decide. They are not approved work.

## Which repository goes first

`ejaab-api` leads, one slice at a time. A slice marked "needs `ejaab-api`" can start once the same slice has ✅ in `../ejaab-api/docs/milestones/`. If the API has no slice with that ID, its endpoints must be in `../ejaab-api/openapi.yaml`. Otherwise stop and tell the owner which API slice is missing.
