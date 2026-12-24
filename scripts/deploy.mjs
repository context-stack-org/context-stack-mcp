import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const { config } = JSON.parse(readFileSync(new URL("package.json", root), "utf8"));
const env = {
  ...process.env,
  GIT_TERMINAL_PROMPT: "0",
  NODE_OPTIONS: "--dns-result-order=ipv4first --no-network-family-autoselection"
};

function git(...args) {
  return execFileSync("git", args, { cwd: root, encoding: "utf8", env }).trim();
}

try {
  const args = process.argv.slice(2);
  const dryRun = args.length === 1 && args[0] === "--dry-run";
  if (args.length && !dryRun) throw new Error("Usage: npm run deploy -- [--dry-run]");
  if (!process.env.npm_execpath) throw new Error("Run this script with npm run deploy.");
  if (git("branch", "--show-current") !== "main" || git("status", "--porcelain")) {
    throw new Error("Deployment requires a clean main checkout.");
  }
  const revision = git("rev-parse", "HEAD");
  if (!dryRun) {
    const origin = git("remote", "get-url", "origin");
    if (!/^https:\/\/github\.com\/context-stack-org\/context-stack-mcp(?:\.git)?$/.test(origin)) {
      throw new Error("Deployment requires the context-stack-org origin.");
    }
    git("fetch", "origin", "main");
    if (git("rev-parse", "FETCH_HEAD") !== revision) {
      throw new Error("Local HEAD does not match the published origin main.");
    }
  }

  console.log(`Wrangler ${config.wrangler}; main ${revision}${dryRun ? "; dry run" : ""}`);
  console.log(`NODE_OPTIONS=${env.NODE_OPTIONS}`);
  const result = spawnSync(process.execPath, [
    process.env.npm_execpath, "exec", "--yes", "--package", `wrangler@${config.wrangler}`, "--",
    "wrangler", "deploy", "--tag", revision.slice(0, 12), "--message", `main ${revision}`,
    ...args
  ], { cwd: root, env, stdio: "inherit" });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
