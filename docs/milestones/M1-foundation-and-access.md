# M1: Foundation and Access

| | |
|---|---|
| Phase | P1: Mobile MVP, marketing site and admin |
| Previous milestone here | Setup (`docs/SETUP.md`) |
| Read | In `docs/requirements/`: `ADMIN_DASHBOARD` §1, §2, §3.7, §3.9 |

**Goal:** staff can log in with two-step login, see only what their role allows, and change platform settings.

## Slices in build order

**1. Start now (no API needed)**
- M1-02 Admin dashboard shell: Admin dashboard shell with navigation. [F1.1]
- M1-04 Translation files: Translation files for all text and right-to-left-ready layout (DEC-125). _(also in `ejaab-mobile`, `ejaab-web`)_ [F1.1]

**2. Access**
- M1-13 Admin two-step login: Admin login with mandatory two-step login and rate limiting (NFR-036). _(needs `ejaab-api`)_ [F1.4: DEC-103, DEC-105]
- M1-14 Admin roles: Role-based access: six admin roles and their permissions. _(needs `ejaab-api`)_ [F1.4: DEC-103, DEC-105]
- M1-16 Admin users: Super Admin adds, removes and changes roles. _(needs `ejaab-api`)_ [F1.4: DEC-103, DEC-105]
- M1-15 Audit log: Audit log for all admin actions. _(needs `ejaab-api`)_ [F1.4: DEC-103, DEC-105]

**3. Settings**
- M1-18 Settings screen: Settings screen in admin, with audit logging of changes. _(needs `ejaab-api`)_ [F1.5]

## Main rules

- An admin without two-step login set up cannot get in (DEC-105).
- Screens follow the permission matrix in `ADMIN_DASHBOARD` §2. The Go API enforces it; hiding a button is not security.
- There is no "log in as user" (DEC-105).
- Login tokens stay in secure cookies, read only on the Next.js server.
- Every settings change appears in the audit log.

## Acceptance criteria

AC-ADM-005, and AC-ADM-004 with the open markets setting: the daily invitation limit that it names comes with M5.

## Owner needs to provide

- Admin roles for the first real staff members: M1-14
