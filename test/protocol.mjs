import assert from "node:assert/strict";
import worker from "../src/worker.js";

const versionKey = "io.modelcontextprotocol/protocolVersion";
const legacy = "2025-06-18";
const latest = "2026-07-28";
const unsupported = ["2025-03-26", "2025-11-25", "1900-01-01"];

async function post(method, params, header, id = 1) {
  const headers = { "content-type": "application/json", accept: "application/json, text/event-stream" };
  if (header) headers["mcp-protocol-version"] = header;
  return worker.fetch(new Request("http://127.0.0.1/mcp", {
    method: "POST",
    headers,
    body: JSON.stringify({ jsonrpc: "2.0", ...(id === null ? {} : { id }), method, params })
  }), {});
}

for (const offered of [...unsupported, legacy]) {
  for (const header of [undefined, offered]) {
    const init = await post("initialize", {
      protocolVersion: offered, capabilities: {}, clientInfo: { name: "version-test", version: "1.0.0" }
    }, header);
    assert.equal(init.status, 200, offered);
    assert.equal((await init.json()).result.protocolVersion, legacy, offered);
  }
  const ready = await post("notifications/initialized", {}, legacy, null);
  assert.equal(ready.status, 202);
  assert.equal(await ready.text(), "");
  const tools = await post("tools/list", {}, legacy);
  assert.equal(tools.status, 200);
  assert.ok((await tools.json()).result.tools.some(tool => tool.name === "get_glossary_term"));
  console.log(`PASS initialize ${offered} -> ${legacy}, initialized and tools/list`);
}

const modernParams = { _meta: { [versionKey]: latest, "io.modelcontextprotocol/clientCapabilities": {} } };
const modern = await post("server/discover", modernParams, latest);
assert.equal(modern.status, 200);
assert.ok((await modern.json()).result.supportedVersions.includes(latest));
assert.ok((await (await post("tools/list", modernParams, latest)).json()).result.tools.length);
console.log(`PASS ${latest} server/discover and tools/list`);

for (const version of unsupported) {
  const invalid = await post("tools/list", {}, version);
  assert.equal(invalid.status, 400);
  assert.equal((await invalid.json()).error.code, -32022);
}
console.log("PASS unsupported versions still return HTTP 400 after negotiation.");
