---
name: build-screen
description: Build or change a page, form or component to our design, accessibility and translation rules. Use for all interface work.
---

# Build a screen

## Steps

1. Look for something to reuse: `src/app/_components/shared`, then `ui`, then shadcn.
2. Put code where it belongs: used by one route → that route's `_components/`; by several → `shared/` (props only, no data); logic → `src/hooks`.
3. Build **every state**: loading, empty, error, no permission, and the normal one with very long text.
4. Put all text in the translation files.
5. Look at it at 375px and 1280px wide, in left-to-right and right-to-left. If you can't open a browser, say so and list what the owner should check.

## Styling

- Design tokens for colours, spacing and fonts. No inline styles.
- No ternaries in `className`: use `aria-*` or `data-*` with Tailwind variants, or `cva`.
- Use `ms-`, `me-`, `ps-`, `pe-`, `text-start` and `text-end`, not left and right, so right-to-left works.
- 200 lines at most. Split by responsibility.

## Accessibility

- Real buttons, links and labels. Icon-only buttons have an accessible name.
- Everything works by keyboard, with visible focus. Dialogs close with Escape and return focus.
- Text contrast at least 4.5:1. Never show status by colour alone.
- Form errors appear next to their field and are linked to it.

## In `ejaab-admin`

- Show actions according to the permission matrix; the API still decides.
- ID images and reported chats load only when staff open them, because every view is logged. Never in a list, preview or preload.
- Serious actions (ban, hard delete) ask for a reason and a confirmation.

## In `ejaab-web`

- Public pages: server components, SEO metadata, compressed images.
- No invented numbers, reviews or success stories.
