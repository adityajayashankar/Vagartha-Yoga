import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  outputDir: "artifacts/test-results",
  fullyParallel: false,
  timeout: 60000,
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000",
    headless: true,
    // The cloth is WebGL2, which headless Chromium leaves off without these.
    launchOptions: {
      args:
        process.platform === "win32"
          ? ["--enable-gpu", "--use-angle=d3d11"]
          : ["--enable-unsafe-swiftshader"],
    },
  },
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: "npm run dev",
        url: "http://localhost:3000",
        reuseExistingServer: true,
      },
});
