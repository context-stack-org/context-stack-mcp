import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const wranglerRequire = createRequire(require.resolve("wrangler"));
const { Miniflare, Response, convertV4MiniflareOptions } = wranglerRequire("miniflare");
const config = readFileSync(new URL("../wrangler.toml", import.meta.url), "utf8");
const compatibilityDate = config.match(/^compatibility_date = "([^"]+)"$/m)?.[1];
assert.ok(compatibilityDate, "Use the deployed Worker's compatibility date");

const origin = "https://context-stack.org";
const markdown = "# Page served directly\n";
const fixtures = new Map([
  [origin + "/docs/index.md", [markdown, { headers: { "content-type": "text/markdown" } }]],
  [origin + "/docs/glossary.md", ["Redirect body must not be exposed", {
    status: 302, headers: { location: origin + "/docs/unexpected.md" },
  }]],
  [origin + "/docs/connect-ai.md", ["Not found body must not be exposed", { status: 404 }]],
]);
const requests = [];
const modulesRoot = fileURLToPath(new URL("../src/", import.meta.url));
const imports = readdirSync(modulesRoot, { recursive: true })
  .filter(name => name.endsWith(".js") && name !== "worker.js" && name !== "server.js");
const miniflare = new Miniflare(convertV4MiniflareOptions({
  workers: [{
    compatibilityDate,
    modulesRoot,
    modules: ["worker.js", ...imports].map(name => ({ type: "ESModule", path: join(modulesRoot, name) })),
    outboundService(request) {
      requests.push(request.url);
      assert.equal(request.method, "GET");
      const fixture = fixtures.get(request.url);
      assert.ok(fixture, "Unexpected outbound request: " + request.url);
      return new Response(...fixture);
    },
  }],
}));

async function readDoc(slug) {
  const uri = "context-stack://docs/" + slug;
  const response = await miniflare.dispatchFetch("http://localhost/mcp", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "mcp-protocol-version": "2025-06-18",
    },
    body: JSON.stringify({
      jsonrpc: "2.0", id: slug, method: "resources/read", params: { uri },
    }),
  });
  assert.equal(response.status, 200, uri);
  return response.json();
}

try {
  const direct = await readDoc("index");
  assert.equal(direct.result?.contents[0].text, markdown, JSON.stringify(direct));
  for (const [slug, code, message] of [
    ["glossary", -32602, /Resource source redirected.*\(302\)/],
    ["connect-ai", -32602, /Could not fetch resource source.*\(404\)/],
  ]) {
    const reply = await readDoc(slug);
    assert.equal(reply.result, undefined, slug);
    assert.equal(reply.error?.code, code, JSON.stringify(reply));
    assert.match(reply.error.message, message, slug);
    assert.ok(!reply.error.message.includes("body must not be exposed"), slug);
  }
  assert.deepEqual(requests, [...fixtures.keys()]);
  console.log("Workers runtime: direct Markdown read, redirect rejected, and 404 rejected.");
} finally {
  await miniflare.dispose();
}
