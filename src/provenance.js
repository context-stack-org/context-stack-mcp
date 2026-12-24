const github = "https://github.com/context-stack-org";
const raw = "https://raw.githubusercontent.com/context-stack-org";

// Source snapshots verified against the new organization's published main branches.
const documentCommits = new Map(Object.entries({
  "context-stack": "43b63d23fbd86cc742179a557a878fa78a6008ad",
  ContextOps: "485761c2a90a316882f61eab3e90c6d3f1df5e39",
  ContextBoundary: "f5f6a37e3def5211c87762b84bc79f86d4cc8b60",
  "contextboundary-gw": "51cab59b35c9c43f9b303ca2c707cee1a553f90d",
  Sthala: "edb9a316f6572bd29fc567be2886d397ec228641",
  Griha: "ac7797c0c257d648788b957d7adce3a96300909a"
}));

export function workerProvenance(env) {
  const metadata = env?.CF_VERSION_METADATA;
  return {
    application_revision: metadata
      ? (/^[0-9a-f]{12}$/.test(metadata.tag) ? metadata.tag : "untagged")
      : (env?.ADVISOR_APP_REVISION || "local"),
    worker_version_id: metadata
      ? (metadata.id || "unknown")
      : (env?.ADVISOR_WORKER_VERSION_ID || "local")
  };
}

function fileAtCommit(repository, path, commit) {
  return { path, commit, url: `${github}/${repository}/blob/${commit}/${path}` };
}

export function pinnedDocument(url) {
  const match = /^(?:https:\/\/github\.com\/context-stack-org\/([^/]+)\/blob|https:\/\/raw\.githubusercontent\.com\/context-stack-org\/([^/]+))\/main\/(.+)$/.exec(url);
  if (!match) return null;
  const repository = match[1] ?? match[2];
  const path = match[3];
  const commit = documentCommits.get(repository);
  if (!commit) return null;
  return {
    file: fileAtCommit(repository, path, commit),
    rawUrl: `${raw}/${repository}/${commit}/${path}`
  };
}

export function recommendationProvenance(env, firstRead) {
  const worker = workerProvenance(env);
  const commit = worker.application_revision;
  const paths = ["src/mcp/handler.js", "src/stack-catalog.js"];
  return {
    ...worker,
    sources: /^(?:[0-9a-f]{12}|[0-9a-f]{40})$/.test(commit)
      ? paths.map((path) => fileAtCommit("context-stack-mcp", path, commit))
      : [],
    first_read: pinnedDocument(firstRead)?.file ?? null
  };
}
