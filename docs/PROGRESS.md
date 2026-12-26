# Progress: ejaab-admin

Update this file at the end of every slice.

## Done

- **Setup:** project created with T3, checks and CI configured, `health` router proven against the Go API

## Next

These need nothing from the API beyond `/health`, so they can start now:

1. **S1.1.2** Dashboard shell with navigation
2. **S1.1.4** Translation files and right-to-left-ready layout

## Waiting

- **S1.4.1** Admin login: its endpoints are now in `openapi.yaml`, and so is logout (`POST /api/v1/admin/auth/logout`), so it can start after S1.1.2 and S1.1.4
