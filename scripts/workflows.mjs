import { readFile, writeFile } from "node:fs/promises";

const check = process.argv.includes("--check");

async function readOptional(path) {
  try {
    return (await readFile(path, "utf8")).replaceAll("\r\n", "\n");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

// Publish only these two files. Never evaluate Actions expressions or read env.
for (const name of ["ci", "deploy"]) {
  const source = await readOptional(`.github/workflows/${name}.yml`);
  const path = `public/${name}.yml.txt`;
  const copy = await readOptional(path);
  const text = source?.trim() ? source : copy;
  if (!text?.trim()) {
    console.warn(`Workflow preview unavailable: ${path}`);
    if (check && source !== undefined) process.exitCode = 1;
    continue;
  }

  // The deploy job references a runtime token. The expression contains no value.
  const literal = text
    .replace(/^\s*GH_TOKEN: \$\{\{ github\.token \}\}\s*$/gm, "")
    .replace(/^\s*id-token: (write|none)\s*$/gm, "");
  if (
    /-----BEGIN .*PRIVATE KEY|\b(?:gh[pousr]_|github_pat_|AKIA|ASIA)[\w-]{16,}|\bsecrets[.\[]|(?:token|password|secret|api[_-]?key|access[_-]?key)\s*[:=][ \t]*\S/i.test(
      literal,
    )
  ) {
    throw new Error(
      `Possible credential in ${path}. Review before publishing.`,
    );
  }
  if (!source?.trim() || copy === source) continue;
  if (check) {
    console.error(`Stale or missing ${path}. Run npm run workflows:sync.`);
    process.exitCode = 1;
  } else {
    await writeFile(path, source);
  }
}
