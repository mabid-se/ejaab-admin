import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("src", import.meta.url)) },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["src/test-setup.ts"],
    unstubGlobals: true,
    env: {
      API_URL: "http://api.test",
      // Component tests run server code in a browser-like environment, which
      // env.js would refuse.
      SKIP_ENV_VALIDATION: "1",
    },
  },
});
