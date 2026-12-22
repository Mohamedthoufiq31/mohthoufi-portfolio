# Architecture

Vercel serves static assets at the domain root. Section fragments use native anchors. No API server, credentials, client database or command interpreter is required.

- scripts/build.mjs pre-renders src/App.tsx into static HTML with the same metadata as the browser bundle. src/main.tsx hydrates the production page and mounts the application directly in development. The app composes navigation and portfolio sections. src/style.css defines theme, responsive layouts and motion preferences.
- src/data.ts holds profile fields, training, projects, timelines, and diagram nodes, descriptions and directed edges. The three project diagrams summarize the supplied descriptions. Arrows indicate dependencies or event flow and omit unconfirmed network boundaries. Each track lists the main path by node index. src/Diagram.tsx renders each interactive flow as it approaches the viewport, places remaining edges in the branch row and switches to vertical flow in narrow containers. Keep captions and notes aligned with the nodes.
- src/Terminal.tsx maps known commands to data in memory. History lasts until reload. Files do not use filesystem access. React escapes user text.
- The pipeline in the introduction animates the six stages from src/data.ts. It is illustrative. src/TechIcon.tsx maps technology names to local SVGs.
- vite.config.ts injects the build commit, repository, UTC timestamp and package version. Local builds use the local HEAD if available. Vite serves the public workflow text files directly and copies them once into dist. The SSR build skips public assets.

The Actions quality job builds once per workflow run. The main push runs standalone CI and an independent reusable CI invocation inside Deploy. This costs a second check run and keeps the Pages artifact in the same workflow as its consumer. Only the publish job receives Pages and OIDC write permissions. Failed checks block publication. Reports are retained for 14 days.
