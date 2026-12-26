# M6: Chat

| | |
|---|---|
| Phase | P1: Mobile MVP, marketing site and admin |
| Previous milestone here | M3 |
| Read | In `docs/requirements/`: `CHAT_AND_MODERATION` §2, §3 |

**Goal:** uncertain chat images reach a person, who approves or rejects them before delivery.

## Slices in build order

**1. Image review**
- M6-06 Chat images: Image upload to temporary storage; automated moderation with the image model from M3-06; deliver, reject or send to review. _(needs `ejaab-api`; also in `ejaab-mobile`)_ [F6.2: DEC-018]

## Main rules

- The image is not delivered until a moderator approves it. A rejected image is never delivered.
- Staff see the image under review, not the rest of the conversation (DEC-060).

## Acceptance criteria

AC-CHT-008.

## Open points

- **Who may review:** the permission matrix has no row for chat images. Decide in the spec.
