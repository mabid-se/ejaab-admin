import { expect, it, vi } from "vitest";

import { createCaller } from "@/server/api/root";

const caller = createCaller({ headers: new Headers() });

it("returns ok when the API is running", async () => {
  const fetchMock = vi.fn(async (_url: string) => new Response("ok"));
  vi.stubGlobal("fetch", fetchMock);

  await expect(caller.health.check()).resolves.toBe("ok");
  expect(fetchMock.mock.calls[0]?.[0]).toBe("http://api.test/health");
});

it("gives a clear error when the API is stopped", async () => {
  vi.stubGlobal("fetch", async () => {
    throw new TypeError("fetch failed");
  });

  await expect(caller.health.check()).rejects.toMatchObject({
    code: "SERVICE_UNAVAILABLE",
    message: "The API is not available. Please try again.",
  });
});

it("gives a clear error when the API answers with a failure", async () => {
  vi.stubGlobal(
    "fetch",
    async () => new Response("Bad gateway", { status: 502 }),
  );

  await expect(caller.health.check()).rejects.toMatchObject({
    code: "SERVICE_UNAVAILABLE",
    message: "The API is not available. Please try again.",
  });
});
