import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import pkg from "./package.json" with { type: "json" };
// Workflow previews are optional when the deployment excludes .github.
const workflows = ["ci", "deploy"].filter((name) =>
  existsSync(`.github/workflows/${name}.yml`),
);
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
  plugins: [
    react(),
    tailwind(),
    {
      name: "workflow-sources",
      configureServer(server) {
        for (const name of workflows)
          server.middlewares.use("/" + name + ".yml.txt", (_, res) => {
            res.setHeader("Content-Type", "text/plain");
            res.end(readFileSync(".github/workflows/" + name + ".yml"));
          });
      },
      generateBundle() {
        for (const name of workflows)
          this.emitFile({
            type: "asset",
            fileName: name + ".yml.txt",
            source: readFileSync(".github/workflows/" + name + ".yml"),
          });
      },
    },
  ],
  define: {
    __BUILD__: JSON.stringify({
      sha,
      repo: process.env.GITHUB_REPOSITORY || "",
      time: process.env.PORTFOLIO_BUILD_TIME || new Date().toISOString(),
      version: pkg.version,
    }),
  },
});
