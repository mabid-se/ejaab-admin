# ejaab-admin

The staff dashboard for Ejaab, built with Next.js and tRPC.

1. Install [Bun](https://bun.sh), then run `bun install`.
2. Copy `.env.example` to `.env`.
3. Start `ejaab-api`, then run `bun run dev` and open http://localhost:3001.

Checks: `bun run lint`, `bun run typecheck`, `bun run test`, `bun run build`.

After `../ejaab-api/openapi.yaml` changes, run `bun run generate:api`.
