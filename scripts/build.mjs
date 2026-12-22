import { build } from "vite";
import { readFile, writeFile, readdir } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

// Generate the public bundle and static markup with identical metadata.
process.env.PORTFOLIO_BUILD_TIME = new Date().toISOString();
await build();
await build({
  build: {
    ssr: "src/App.tsx",
    outDir: "node_modules/.portfolio-render",
    copyPublicDir: false,
    rolldownOptions: { output: { entryFileNames: "server.mjs" } },
  },
});
const { App } = await import("../node_modules/.portfolio-render/server.mjs");
const html = await readFile("dist/index.html", "utf8");
const markup = renderToString(createElement(App));
const fonts = (await readdir("dist/assets"))
  .filter((path) => path.endsWith(".woff2"))
  .map(
    (path) =>
      `<link rel="preload" href="/assets/${path}" as="font" type="font/woff2" crossorigin>`,
  )
  .join("\n");
await writeFile(
  "dist/index.html",
  html
    .replace("</head>", fonts + "</head>")
    .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`),
);
