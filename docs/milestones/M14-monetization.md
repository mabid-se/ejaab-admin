# M14: Monetization

| | |
|---|---|
| Phase | P3: Before the free year ends |
| Previous milestone here | M8 |
| Read | In `docs/requirements/`: `MONETIZATION`; `SECURITY_AND_COMPLIANCE` §3 |

**Goal (all projects together):** AC-MON-001 to 004 pass and a real purchase works in each store and on the web.

## Slices in build order

**1. Free and Premium limits**
- M14-07 Free and Premium limits: Separate Free and Premium limits, changed by admins without an app release. _(needs `ejaab-api`)_ [F14.3: DEC-117]
- M14-10 Priority support: Priority support for Premium. _(needs `ejaab-api`)_ [F14.3: DEC-117]

## Main rules

- Safety, privacy, verification, wali, block and report are never paid (BR-MON-014).
- A subscription belongs to the candidate and covers all of their representatives, for that candidate only.
- In the free year, everyone has Premium limits (BR-MON-011).
- Limits are admin settings. No paid profile boosts.
- A contact view still respects the phone privacy setting and the invitation filter.

## Acceptance criteria

AC-MON-001 to 004.

## Owner needs to provide

- Web payment gateway (OQ-029), store fee programmes and prices per country

## Open points

- **"Priority support"** (M14-10): what the user gets, and how support requests arrive, is not decided.
