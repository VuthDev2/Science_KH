import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@lab-core": path.resolve(__dirname, "./packages/lab-core/src"),
      "@lab-storage": path.resolve(__dirname, "./packages/lab-storage/src"),
      "@lab-content": path.resolve(__dirname, "./packages/lab-content/src"),
      "@lab-engines": path.resolve(__dirname, "./packages/engines"),
      "@lab-instruments": path.resolve(__dirname, "./packages/instruments/src"),
      "@lab-render": path.resolve(__dirname, "./packages/lab-render/src"),
      "@lab-ui-web": path.resolve(__dirname, "./packages/lab-ui-web/src"),
      "@lab-ui-native": path.resolve(__dirname, "./packages/lab-ui-native/src"),
    },
  },
  test: {
    include: ["packages/**/*.test.ts", "packages/**/*.test.tsx", "src/**/*.test.ts"],
  },
});
