# M3: Verification and Approval

| | |
|---|---|
| Phase | P1: Mobile MVP, marketing site and admin |
| Previous milestone here | M2 |
| Read | In `docs/requirements/`: `IDENTITY_VERIFICATION`; `ADMIN_DASHBOARD` §3.2, §3.3; `PROFILE_REQUIREMENTS` §4, §4a |

**Goal:** a profile goes from submission to discoverable through both admin queues.

## Slices in build order

**1. Identity queue**

- M3-02 Verification queue: Verification Officer queue in admin: compare, approve, reject with reason; save a fingerprint of the ID number for bans (DEC-080). _(needs `ejaab-api`)_ [F3.1: DEC-096, DEC-097]

**2. Profile queue**

- M3-04 Profile approval queue: photo-face check, free-text rules, policy checks. _(needs `ejaab-api`)_ [F3.2: DEC-011, DEC-073, DEC-120]
- M3-05 Approve or reject profile: Approve / reject with reason; profile becomes discoverable only when both verification and approval pass. _(needs `ejaab-api`)_ [F3.2: DEC-011, DEC-073, DEC-120]

**3. More kinds of checks**

- M3-08 Representative ID verification: Representative ID verification before invitations, chat or seeing full profiles (DEC-179). _(needs `ejaab-api`; also in `ejaab-mobile`)_ [F3.3: DEC-049]
- M3-10 Pending profile changes: Pending-change handling; old verified data stays live. _(needs `ejaab-api`; also in `ejaab-mobile`)_ [F3.4: DEC-098, DEC-123]

**4. Admin overview**

- M3-13 Admin home page: Admin home page with queue counts; reports and appeals are added in M7. _(needs `ejaab-api`)_ [F3.6: DEC-103]
- M3-14 User lookup: User and representative lookup. _(needs `ejaab-api`)_ [F3.6: DEC-103]

**5. Edits after approval**

- M3-07 Automatic edit checks: Automatic checks on photo and free-text edits after approval; suspicious edits wait for a moderator (DEC-177). **Last, because its API slice is last.** _(needs `ejaab-api`; also in `ejaab-mobile`)_ [F3.2: DEC-011, DEC-073, DEC-120]

## Main rules

- Only Super Admin, Admin and Verification Officer can open ID documents. Moderators see the selfie, but never the ID (DEC-195). Every view is logged.
- A moderator reviews a profile only after the identity is verified (DEC-195).
- Under 18, a fake document and an already used ID are final rejections (DEC-197).
- A rejection always needs a reason.
- Identity verification and profile approval are separate steps.
- Edits held by automatic checks and re-verification requests are marked separately.
- Reject partner demands about caste or complexion. Allow neutral family background.
- ID images use short-lived links from the API and are never stored in the browser.

## Acceptance criteria

AC-ADM-001; AC-IDV-001 to 003; AC-PRF-010, 014; the ID-document part of AC-PRV-005.
