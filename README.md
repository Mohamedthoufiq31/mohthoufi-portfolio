# Mohamed Thoufiq K · Cloud & DevOps Engineer

[Production target](https://mohthoufi.me) · [CI](.github/workflows/ci.yml) · [Deploy](.github/workflows/deploy.yml)

![Portfolio preview](docs/preview.png)

[View the mobile layout](docs/mobile.png) · [View the dark theme](docs/dark.png)

Explore four engineering projects, inspect service connections, or type `help` in the simulated shell. This static React and TypeScript application uses Vite, Tailwind, Framer Motion, Lucide, React Icons and locally bundled Inter, Instrument Serif, Jersey 10, Space Grotesk and JetBrains Mono fonts. Use the sun or moon button to switch themes. Ctrl+K or Cmd+K opens the portfolio search. Service icons in public/icons come from [SVG Logos](https://github.com/gilbarbara/logos) via Iconify (CC0). Trademarks belong to their respective owners.

## Before publishing

- Edit links in [src/data.ts](src/data.ts). GitHub and LinkedIn are the active contact channels. Add an email if desired. The portrait comes from the linked GitHub profile and the badge from the public Credly credential. The download at public/resume.pdf is the original Mohamed_Thoufiq_K_Resume.pdf. Check for private details and hidden metadata.
- The three AWS case studies link to individual directories in [AWS-Projects](https://github.com/Mohamedthoufiq31/AWS-Projects). Keep the AI work in progress until documented. Use only authorized credential artwork and evidence.
- The source remote has not been supplied. After connecting GitHub, replace OWNER/REPO in the snippet below and remove the code fence to activate the README badges.

```md
[![CI](https://github.com/OWNER/REPO/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/OWNER/REPO/actions/workflows/ci.yml)
[![Deploy](https://github.com/OWNER/REPO/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/OWNER/REPO/actions/workflows/deploy.yml)
```

## Develop and test

Use Node.js 24 LTS, npm and Chrome. From this directory run:

```sh
npm ci
npm run dev
```

Use the local URL printed by Vite. The production build includes static HTML for the portfolio and loads the interactive diagrams as they approach the viewport. Run the checks in another shell. Set CHROME_PATH to a compatible system Chromium executable if needed.

```sh
npm run format
npm run lint
npm run typecheck
npm test
npm audit --audit-level=high
npm run build
npx playwright install --with-deps chromium
npm run e2e
npx lhci autorun
npm run preview
```

Use `npx prettier --write .` to reformat. Vitest checks command behavior and diagram coverage. Playwright runs against dist at four viewport widths. Lighthouse CI checks a local production build. Review the generated HTML reports before release.

## Workflow previews

The source files live in .github/workflows. After edits run `npm run workflows:sync` and commit public/ci.yml.txt and public/deploy.yml.txt alongside the workflows. Builds and development startup synchronize available sources automatically. The existing CI test step runs `npm run workflows:check` before unit tests to catch drift. Review changes for sensitive values before publishing. The script checks common credential patterns and never interpolates Actions expressions.

Vercel excludes .github and serves the committed copies at /ci.yml.txt and /deploy.yml.txt. If both source and preview are absent, the build warns and skips that preview.

## Delivery

```mermaid
flowchart LR
  Commit --> GitHub --> Actions --> Checks
  Checks --> Build --> Playwright --> Lighthouse --> Artifact
  Artifact --> Pages
  GitHub --> Vercel --> Domain[mohthoufi.me]
```

CI runs for main pushes, pull requests to main and manual dispatch. Deploy calls the same checks on main pushes and publishes only its own tested artifact. See [architecture](docs/ARCHITECTURE.md), [branch protection and Pages](docs/DEPLOYMENT.md) and [DNS and HTTPS](docs/DNS_SETUP.md).

For a regression, revert the offending commit on a branch and merge the reviewed rollback through CI. See the [runbook](docs/RUNBOOK.md) for commands and troubleshooting. Follow [security guidance](SECURITY.md) when reviewing dependencies and public materials.
