# Progress: ejaab-admin

Update this file at the end of every slice.

## Done

- **Setup:** project created with T3, checks and CI configured, `health` router proven against the Go API

## Next

These need nothing from the API beyond `/health`, so they can start now:

1. **M1-02** Dashboard shell with navigation
2. **M1-04** Translation files and right-to-left-ready layout

## Waiting

- **M1-13** Admin login: its endpoints are now in `openapi.yaml`, and so is logout (`POST /api/v1/admin/auth/logout`), so it can start after M1-02 and M1-04
- **M3** Verification and approval: comes after M1 and M2 here. Its endpoints are in `openapi.yaml`. Each slice waits for the same slice in `ejaab-api`; the order in `docs/milestones/` already matches its order
