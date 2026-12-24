# Setup: ejaab-admin

One-time setup, before the first slice. No spec is needed for this.

## 1. Create the project

The tool may refuse a folder that already has files, so create it in a temporary folder and move it in:

1. In `projects/`, run: `bunx create-next-app@latest ejaab-admin-new --ts --app --src-dir --tailwind --eslint --import-alias "@/*" --use-bun`
2. Move everything into `ejaab-admin` **except** `.git`, `node_modules`, `AGENTS.md` and `CLAUDE.md`. Keep the ones already in `ejaab-admin`.
3. Delete the temporary folder, then run `bun install` in `ejaab-admin`.

## 2. Configure

- `tsconfig.json`: strict mode, and `@/*` pointing to `./src/*`.
- ESLint: the relative-import rule from `docs/STANDARDS.md` §2, plus `no-nested-ternary`. Change the starter files to match.
- Prettier, Vitest with Testing Library, and shadcn/ui.
- Scripts: `dev` (port 3001), `build`, `lint`, `format`, `typecheck`, `test`.
- `generate:api`: `openapi-typescript ../ejaab-api/openapi.yaml -o src/types/api.ts`. Commit the generated file, because GitHub can't see the other repository.
- `.gitignore`: `.env*` except `.env.example`. Put `API_URL=http://localhost:8080` in `.env.example`.
- GitHub Actions: install with Bun, then lint, typecheck, test and build on every push.

## 3. tRPC to Go API

Set up the files listed in `docs/STANDARDS.md` §3, with one router, `health`, that calls `GET /health`. Show the result on the start page, so the whole path is proven.

## 4. Hosting check

It will run on Cloudflare (DEC-170). Before using a new Next.js feature, check that Cloudflare's Next.js adapter supports it.

## Done when

- [ ] `bun run dev` works on port 3001.
- [ ] Lint, typecheck, test and build pass.
- [ ] A relative import makes lint fail.
- [ ] The health router returns `ok` with the API running, and a clear error when it is stopped.
