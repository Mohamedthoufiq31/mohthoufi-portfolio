# Operations

- Install fails — check Node 24 and npm registry access. Reproduce with npm ci. Update the lock intentionally when changing dependencies.
- CI fails — inspect the first failed step and test-reports artifact. Run the README checks locally. For browser issues install Chromium and system dependencies. Compare Lighthouse reports under comparable CPU load. Avoid lowering gates to mask regressions.
- Deployment blocked — check the quality job, main tip, environment approval, Pages source and job permissions. A superseded commit should remain unpublished. Confirm the latest Deploy run succeeds.
- Empty page or missing assets — check the root domain configuration, dist/CNAME and network requests for /assets/. For certificate errors follow DNS_SETUP.md.
- Unavailable badges — confirm a public repository, correct workflow filenames, main branch runs and GitHub availability. Local builds intentionally have no live status.

## Rollback

Find the last healthy deployment in Environments and identify the offending commit using git log. Start from a clean checkout.

```sh
git switch main
git pull --ff-only
git switch -c rollback-portfolio
git revert BAD_COMMIT_SHA
npm ci
npm test
npm run build
git push -u origin rollback-portfolio
```

Replace BAD_COMMIT_SHA first. For a merge commit verify the mainline parent before using git revert -m 1. Resolve conflicts and open a pull request to main. After review and successful checks, merge and monitor Deploy. Confirm the new revert SHA on the site and repeat the launch smoke checks. Leave history intact. DNS changes need a separate approved rollback using the saved records.
