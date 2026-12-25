# M1: Foundation and Access

| | |
|---|---|
| Phase | A. Foundation |
| Previous milestone here | Setup (`docs/SETUP.md`) |
| Read | In `docs/requirements/`: `ADMIN_DASHBOARD` §1, §2, §3.7, §3.9 |

**Goal:** staff can log in with two-step login, see only what their role allows, and change platform settings.

## Slices in build order

**1. Start now (no API needed)**
- S1.1.2 Admin dashboard shell with navigation. [F1.1]
- S1.1.4 Translation files for all text and right-to-left-ready layout (DEC-125). _(also in `ejaab-mobile`, `ejaab-web`)_ [F1.1]

**2. Access**
- S1.4.1 Admin login with mandatory two-step login. _(needs `ejaab-api`)_ [F1.4: DEC-103, DEC-105]
- S1.4.2 Role-based access: six admin roles and their permissions. _(needs `ejaab-api`)_ [F1.4: DEC-103, DEC-105]
- S1.4.3 Audit log for all admin actions. _(needs `ejaab-api`)_ [F1.4: DEC-103, DEC-105]

**3. Settings**
- S1.5.2 Settings screen in admin, with audit logging of changes. _(needs `ejaab-api`)_ [F1.5]

## Main rules

- An admin without two-step login set up cannot get in (DEC-105).
- Screens follow the permission matrix in `ADMIN_DASHBOARD` §2. The Go API enforces it; hiding a button is not security.
- There is no "log in as user" (DEC-105).
- Login tokens stay in secure cookies, read only on the Next.js server.
- Every settings change appears in the audit log.

## Acceptance criteria

AC-ADM-004, AC-ADM-005.

## Owner needs to provide

- Admin roles for the first real staff members: S1.4.2

## Open points

- **Managing admin users** (`ADMIN_DASHBOARD` §3.10) has no slice. Suggestion: add it to S1.4.2.
- **Home page queue counts** (§3.1) have no slice. Suggestion: show each count when its queue is built (M3 and M7).
