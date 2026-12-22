import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://localhost:4173",
    reducedMotion: "reduce",
    launchOptions: { executablePath: process.env.CHROME_PATH },
  },
  webServer: {
    command: "npm run preview -- --strictPort --bypass-lock",
    port: 4173,
  },
});
