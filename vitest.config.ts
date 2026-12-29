import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "@brand": fileURLToPath(new URL("./brand", import.meta.url)),
    },
  },
  test: { include: ["tests/don-vi/**/*.test.ts"], environment: "node" },
});
