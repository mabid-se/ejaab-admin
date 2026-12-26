# M7: Safety, Moderation and Data Lifecycle

| | |
|---|---|
| Phase | P1: Mobile MVP, marketing site and admin |
| Previous milestone here | M6 |
| Read | In `docs/requirements/`: `CHAT_AND_MODERATION` §7; `ADMIN_DASHBOARD` §2, §3.4 to §3.6; `SECURITY_AND_COMPLIANCE` §2, §3 |

**Goal:** a report can go from submission to enforcement and appeal, and sensitive data can be opened or deleted only with safeguards.

## Slices in build order

**1. Moderation**
- M7-02 Moderation queue: Moderation queue; staff access to reported chats only, logged (DEC-060). _(needs `ejaab-api`)_ [F7.2: DEC-079]
- M7-03 Enforcement ladder: warning, restriction, suspension, ban. _(needs `ejaab-api`; also in `ejaab-mobile`)_ [F7.2: DEC-079]
- M7-04 Appeals review: Appeals reviewed by a different moderator. _(needs `ejaab-api`; also in `ejaab-mobile`)_ [F7.2: DEC-079]
- M7-05 Sensitive sect reports: Senior Moderators only, no automatic action (DEC-071). _(needs `ejaab-api`)_ [F7.2: DEC-079]
- M7-06 User activity view: View one user's activity on an open case, logged (DEC-126). _(needs `ejaab-api`)_ [F7.2: DEC-079]

**2. Restricted data**
- M7-12 Safety record archive: Restricted safety-record archive, opened with a ticket by Senior Moderator or above; no Support access (DEC-178). _(needs `ejaab-api`)_ [F7.4: DEC-076, DEC-080, DEC-124]
- M7-11 Admin hard delete: Admin hard delete with reason and second approval for chats/reports. _(needs `ejaab-api`)_ [F7.4: DEC-076, DEC-080, DEC-124]

## Main rules

- Staff open a chat only from a report. Every view is logged.
- Moderators can warn and restrict. Suspensions and bans need Senior Moderator or above.
- An appeal is reviewed by a different person from the one who acted.
- Sect reports are for Senior Moderators and above, and trigger nothing automatically.
- The safety archive needs a ticket reference. Support can never open it.
- Hard delete is Super Admin only, with a reason, plus a second approval for chats and reports.

## Acceptance criteria

AC-ADM-002, 003; AC-SEC-004, 006; AC-PRV-005.
