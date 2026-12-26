# M8: Launch Readiness

| | |
|---|---|
| Phase | P1: Mobile MVP, marketing site and admin |
| Previous milestone here | M7 |
| Read | In `docs/requirements/`: `ADMIN_DASHBOARD`; `NON_FUNCTIONAL_REQUIREMENTS` |

**Goal:** the dashboard is live at admin.ejaab.app with launch settings, and staff are trained.

## Slices in build order

**1. Prepare**
- M8-08 Launch settings: Launch values for all admin settings, with Premium limits for everyone in the free year (DEC-117). [F8.4]
- M8-09 Staff onboarding: Verification Officer and moderator onboarding. [F8.4]

**2. Test**
- M8-01 End-to-end tests: End-to-end test run against all acceptance criteria. _(needs `ejaab-api`; also in `ejaab-mobile`, `ejaab-web`)_ [F8.1]

**3. Release**
- M8-10 Cloudflare deployment: Deploy the website and the admin dashboard to Cloudflare (DEC-170). _(also in `ejaab-web`)_ [F8.4]

## Main rules

- Every settings value is confirmed by the owner before launch.
- Staff practise with fake data only.
- Every page needs login and is hidden from search engines.

## Acceptance criteria

Every AC that applies to the dashboard.

## Owner needs to provide

- Launch values for all settings: M8-08
- A named second reviewer and other staff: M8-09
