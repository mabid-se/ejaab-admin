---
name: call-api
description: Get or send data through a tRPC route to the Go API. Use whenever a page or component needs data, or the API contract changed.
---

# Call the API

`component → tRPC hook → src/server/api/routers/<feature>.ts → Go API`

## Steps

1. Find the endpoint in `../ejaab-api/openapi.yaml`. Missing? Stop and tell the owner the method, path, request, response and errors needed.
2. Run `bun run generate:api` if the contract changed.
3. Add a procedure to the feature's router: `query` to read, `mutation` to change. Check the input with zod, call the Go API with the generated client, return the result. A new router is listed in `root.ts`.
4. Use `protectedProcedure` unless the page is public.
5. Call it from the component, or from a hook in `src/hooks` when there is logic around it.
6. After a mutation, refresh the queries it changed, and block a second click while it runs.

## Rules

- No `fetch` or Go API address in components, and no rules or calculations in routers.
- No hand-written API types.
- Tokens stay on the Next.js server. Never return one to the browser.
- Errors are turned into messages once, in `trpc.ts`. Show the API's message as it is: it is worded to protect privacy.
- Mocked responses in tests match the contract.
