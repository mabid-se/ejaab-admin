import { render, screen } from "@testing-library/react";
import { NextRequest } from "next/server";
import { beforeEach, expect, it, vi } from "vitest";

import { GET } from "@/app/api/trpc/[trpc]/route";

// Only the Go API is faked. Calls from the page go through the real tRPC route.
const stubApi = (answer: () => Promise<Response>) =>
  vi.stubGlobal("fetch", async (url: string, init?: RequestInit) =>
    url.startsWith("http://api.test")
      ? answer()
      : GET(new NextRequest(url, { headers: init?.headers })),
  );

const renderStatus = async () => {
  const { TRPCReactProvider } = await import("@/trpc/react");
  const { default: HealthStatus } =
    await import("@/app/_components/health-status");
  render(
    <TRPCReactProvider>
      <HealthStatus />
    </TRPCReactProvider>,
  );
};

// A fresh module gives each test an empty query cache.
beforeEach(() => vi.resetModules());

it("shows a checking message, then the API's answer", async () => {
  stubApi(async () => new Response("ok"));
  await renderStatus();

  expect(screen.getByText("Checking…")).toBeInTheDocument();
  expect(await screen.findByText("ok")).toBeInTheDocument();
});

it("shows a clear error when the API is stopped", async () => {
  stubApi(async () => {
    throw new TypeError("fetch failed");
  });
  await renderStatus();

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "The API is not available. Please try again.",
  );
});
