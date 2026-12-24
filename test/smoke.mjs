import assert from "node:assert/strict";
import { handleJsonRpc, httpStatusForResponse } from "../src/mcp/handler.js";
import worker from "../src/worker.js";

const modernMeta = {
  "io.modelcontextprotocol/protocolVersion": "2026-07-28",
  "io.modelcontextprotocol/clientInfo": { name: "context-stack-mcp-smoke", version: "0.1.0" },
  "io.modelcontextprotocol/clientCapabilities": {}
};

const discovered = await handleJsonRpc({
  jsonrpc: "2.0",
  id: "discover-1",
  method: "server/discover",
  params: { _meta: modernMeta }
}, {
  http: {
    protocolVersion: "2026-07-28",
    method: "server/discover"
  }
});
assert.equal(discovered.result._meta["io.modelcontextprotocol/serverInfo"].name, "context-stack-mcp");
assert.equal(discovered.result.serverInfo, undefined);
assert.ok(discovered.result.supportedVersions.includes("2026-07-28"));
assert.ok(discovered.result.capabilities.tools);
assert.ok(discovered.result.capabilities.resources);

const initialized = await handleJsonRpc({
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: { protocolVersion: "2025-06-18" }
});
assert.equal(initialized.result.serverInfo.name, "context-stack-mcp");
assert.equal(initialized.result.protocolVersion, "2025-06-18");

const tools = await handleJsonRpc({
  jsonrpc: "2.0",
  id: 2,
  method: "tools/list",
  params: { _meta: modernMeta }
}, {
  http: {
    protocolVersion: "2026-07-28",
    method: "tools/list"
  }
});
assert.ok(tools.result.tools.some((tool) => tool.name === "recommend_project"));
assert.ok(!tools.result.tools.some((tool) => tool.name === "update_file"));
assert.ok(!tools.result.tools.some((tool) => tool.name === "create_file"));
assert.ok(!tools.result.tools.some((tool) => tool.name === "delete_file"));
assert.equal(tools.result.cacheScope, "public");
assert.equal(httpStatusForResponse(tools), 200);

const headerOnly = await handleJsonRpc({
  jsonrpc: "2.0",
  id: "header-only",
  method: "tools/list",
  params: {}
}, {
  http: {
    protocolVersion: "2026-07-28",
    method: "tools/list"
  }
});
assert.ok(headerOnly.result.tools.some((tool) => tool.name === "recommend_project"));

const mismatch = await handleJsonRpc({
  jsonrpc: "2.0",
  id: "mismatch",
  method: "tools/list",
  params: { _meta: modernMeta }
}, {
  http: {
    protocolVersion: "2025-06-18",
    method: "tools/list"
  }
});
assert.equal(mismatch.error.code, -32020);
assert.match(mismatch.error.message, /Header mismatch/);
assert.equal(httpStatusForResponse(mismatch), 400);
const mismatchHttp = await worker.fetch(new Request("http://localhost/mcp", {
  method: "POST",
  headers: {
    "content-type": "application/json",
    "mcp-protocol-version": "2025-06-18",
    "mcp-method": "tools/list"
  },
  body: JSON.stringify({
    jsonrpc: "2.0",
    id: "mismatch-http",
    method: "tools/list",
    params: { _meta: modernMeta }
  })
}));
assert.equal(mismatchHttp.status, 400);

const disabledWrite = await handleJsonRpc({
  jsonrpc: "2.0",
  id: "disabled-write",
  method: "tools/call",
  params: {
    name: "update_file",
    arguments: {
      repo: "context-stack",
      path: "_nonexistent_security_probe.txt",
      content: "probe",
      message: "probe"
    }
  }
});
assert.equal(disabledWrite.error.code, -32602);
assert.match(disabledWrite.error.message, /Tool disabled: update_file .*read-only/);

const recommendation = await handleJsonRpc({
  jsonrpc: "2.0",
  id: 3,
  method: "tools/call",
  params: {
    name: "recommend_project",
    arguments: {
      question: "We need to govern context handover in AMS and stop stale runbooks reaching agents."
    },
    _meta: modernMeta
  }
}, {
  env: { CF_VERSION_METADATA: { id: "test-version-id", tag: "188eae3ae500" } },
  http: {
    protocolVersion: "2026-07-28",
    method: "tools/call",
    name: "recommend_project"
  }
});
assert.match(recommendation.result.content[0].text, /ContextOps/);

const provenance = recommendation.result.structuredContent.provenance;
const sourceBase = "https://github.com/context-stack-org/context-stack-mcp/blob/188eae3ae500/";
assert.equal(provenance.worker_version_id, "test-version-id");
assert.equal(provenance.application_revision, "188eae3ae500");
assert.deepEqual(provenance.sources, ["src/mcp/handler.js", "src/stack-catalog.js"].map((path) => ({
  path,
  commit: "188eae3ae500",
  url: sourceBase + path
})));
assert.equal(provenance.first_read.url, "https://github.com/context-stack-org/ContextOps/blob/485761c2a90a316882f61eab3e90c6d3f1df5e39/FRAMEWORK.md");

const visibleRecommendation = recommendation.result.content[0].text;
assert.match(visibleRecommendation, /^Recommended starting point: ContextOps$/m);
assert.match(visibleRecommendation, /^Sources:$/m);
assert.match(visibleRecommendation, /^- Commit: 188eae3ae500$/m);
assert.match(visibleRecommendation, /^- Worker version: test-version-id$/m);
for (const { path, url } of provenance.sources) {
  assert.ok(visibleRecommendation.includes(`- ${path}: ${url}`));
}
assert.ok(visibleRecommendation.includes(`- First read (pinned): ${provenance.first_read.url}`));

const egressRecommendation = await handleJsonRpc({
  jsonrpc: "2.0",
  id: 30,
  method: "tools/call",
  params: {
    name: "recommend_project",
    arguments: {
      question: "How do I stop an AI support agent from sending ticket data to an external model vendor?",
      deliveryModel: "AMS"
    },
    _meta: modernMeta
  }
});
assert.match(egressRecommendation.result.content[0].text, /^Recommended starting point: ContextBoundary$/m);
assert.match(egressRecommendation.result.content[0].text, /^Suggested sequence: ContextBoundary -> ContextOps$/m);
console.log("MCP regression passed: external model vendor egress with AMS starts at ContextBoundary");

for (const args of [{}, { question: " " }, { question: 42 }, { question: "Test", deliveryModel: null }]) {
  const response = await worker.fetch(new Request("http://localhost/mcp", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "recommend_project", arguments: args }
    })
  }), {});
  assert.equal(response.status, 400);
  assert.equal((await response.json()).error.code, -32602);
}

const resources = await handleJsonRpc({
  jsonrpc: "2.0",
  id: 4,
  method: "resources/list",
  params: { _meta: modernMeta }
});
assert.ok(resources.result.resources.some((resource) => resource.uri === "context-stack://glossary"));

const prompts = await handleJsonRpc({
  jsonrpc: "2.0",
  id: 5,
  method: "prompts/list",
  params: { _meta: modernMeta }
});
assert.ok(prompts.result.prompts.some((prompt) => prompt.name === "classify_contextboundary_egress"));

const unsupported = await handleJsonRpc({
  jsonrpc: "2.0",
  id: 6,
  method: "tools/list",
  params: {
    _meta: {
      ...modernMeta,
      "io.modelcontextprotocol/protocolVersion": "1900-01-01"
    }
  }
});
assert.equal(unsupported.error.code, -32022);
assert.deepEqual(unsupported.error.data.supported, ["2026-07-28", "2025-06-18"]);
assert.equal(httpStatusForResponse(unsupported), 400);

console.log("Smoke test passed");
