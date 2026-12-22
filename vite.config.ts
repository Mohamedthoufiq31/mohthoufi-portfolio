import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { execSync } from "node:child_process";
import pkg from "./package.json" with { type: "json" };
let sha = process.env.GITHUB_SHA;
if (!sha)
  try {
    sha = execSync("git rev-parse HEAD", {
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
  } catch {
    sha = "Local build";
  }
export default defineConfig({
  plugins: [react(), tailwind()],
  define: {
    __BUILD__: JSON.stringify({
      sha,
      repo: process.env.GITHUB_REPOSITORY || "",
      time: process.env.PORTFOLIO_BUILD_TIME || new Date().toISOString(),
      version: pkg.version,
    }),
  },
});
