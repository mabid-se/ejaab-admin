import { callApi, createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { type operations } from "@/types/api";

type Health =
  operations["getHealth"]["responses"][200]["content"]["text/plain"];

export const healthRouter = createTRPCRouter({
  check: publicProcedure.query(async (): Promise<Health> => {
    const response = await callApi("/health");
    return response.text();
  }),
});
