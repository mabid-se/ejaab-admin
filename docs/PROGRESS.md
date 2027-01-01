# Progress: ejaab-admin

Update this file at the end of every slice.

## Done

- **Setup:** project created with T3, checks and CI configured, `health` router proven against the Go API

## Next

These need nothing from the API beyond `/health`, so they can start now:

1. **M1-02** Dashboard shell with navigation
2. **M1-04** Translation files and right-to-left-ready layout

## Waiting

The API has finished everything that M1, M2 and M3 need here, except M3-07 (2027-01-01).

- **M3-07** Automatic edit checks: waits for the same slice in `ejaab-api`, which needs Docker (owner)
- **M6-06** Chat images: waits for the same slice in `ejaab-api`, which needs M3-06 first. Its endpoints are already in the contract, but don't work yet
