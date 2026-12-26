# M2: Profiles and Representatives

| | |
|---|---|
| Phase | P1: Mobile MVP, marketing site and admin |
| Previous milestone here | M1 |
| Read | In `docs/requirements/`: `ADMIN_DASHBOARD` §3.8; `PROFILE_REQUIREMENTS` §3.0 and §4 |

**Goal:** staff can add and change options such as education and profession without an app release.

## Slices in build order

**1. Option lists**
- M2-16 Option list screens: Admin screens to manage option lists. _(needs `ejaab-api`)_ [F2.5: DEC-122]

## Main rules

- Lists have two levels, e.g. industry then role.
- Only Super Admin and Admin can change them.
- Never add options for complexion, caste, *Married* or *Separated*.

## Acceptance criteria

AC-PRF-005, AC-PRF-009 (the admin parts).

## Open points

- **Early priority:** the mobile education and profession screens (M2-02) need these lists filled.
