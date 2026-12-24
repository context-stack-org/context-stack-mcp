# Deployment

The public MCP endpoint is https://mcp.context-stack.org/mcp. The health endpoint is https://mcp.context-stack.org/health.

## Cloudflare Workers

The Worker needs the Workers AI binding for the advisor model, a Durable Object for numeric advisor budget and rate-limit counters, and outbound HTTPS to `raw.githubusercontent.com` for public document reads.

`ADVISOR_IP_SALT` is the HMAC key for daily per-IP budget pseudonyms. Configure it as a Cloudflare Worker secret. Keep its value out of tracked files and deployment logs.

## Deploy from main

On Windows use `npm.cmd`.

```powershell
npm.cmd test
npm.cmd run deploy -- --dry-run
npm.cmd run deploy
```

The script runs the exact Wrangler version in `package.json` with IPv4-first DNS and Node network-family autoselection disabled. It requires a clean main checkout. A production run fetches origin and checks that HEAD matches the published main. A dry run skips that Git fetch and compiles the Worker without uploading it.

The deploy tags the version with the first 12 characters of the Git commit and records the full commit in the version message. Cloudflare's `CF_VERSION_METADATA` binding returns the tag and version ID. `recommend_project` reports its bundled source files at that revision and separately links the suggested first read. `/advisor` reports the exact public document pins used in the prompt. Update and verify the pins in `src/provenance.js` when changing the advisor's source snapshot.

Record the active version before deploying. If live probes fail, run `wrangler rollback <prior-version-id>` with the same pinned Wrangler and recheck the endpoint.

## Production controls

Keep request-body logging disabled, edge rate limiting enabled, and advisor budget and rate limits configured. Monitor `/health` and verify `tools/list`, `resources/list`, and a `resources/read` against production after deployment.
