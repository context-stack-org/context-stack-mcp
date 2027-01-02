export const SERVER = {
  name: "context-stack-mcp",
  version: "0.1.0",
  protocolVersion: "2026-07-28",
  legacyProtocolVersion: "2025-06-18",
  endpoint: "https://mcp.context-stack.org/mcp",
  doctrine: "Probabilistic intelligence must operate inside deterministic governance boundaries."
};

const gh = "https://github.com/context-stack-org";
const raw = "https://raw.githubusercontent.com/context-stack-org";

// The stack's shape, in the canonical words of context-stack/COMPOSITION.md.
// This file is a canonical surface. Never re-type or reword oneLine.
export const COMPOSITION = {
  oneLine: "ContextOps and ContextBoundary are the specification layer. contextboundary-gw, Sthala and Griha are reference implementations that apply it.",
  statement: `${gh}/context-stack/blob/main/COMPOSITION.md`
};

export const projects = [
  {
    id: "context-stack",
    name: "context-stack",
    kind: "control plane",
    role: "Canonical terminology, locked decisions, stack management",
    status: "active",
    repo: `${gh}/context-stack`,
    summary: "Control plane for stack terminology, locked decisions, and family doctrine. Not part of the composition.",
    docs: [
      { label: "README.md", url: `${gh}/context-stack/blob/main/README.md` },
      { label: "GLOSSARY.md", url: `${gh}/context-stack/blob/main/GLOSSARY.md` },
      { label: "DECISIONS.md", url: `${gh}/context-stack/blob/main/DECISIONS.md` },
      { label: "llms.txt", url: `${gh}/context-stack/blob/main/llms.txt` }
    ]
  },
  {
    id: "contextops",
    name: "ContextOps",
    kind: "specification",
    role: "Organizational context governance",
    status: "1.0.0",
    repo: `${gh}/ContextOps`,
    summary: "Vendor-neutral framework for governing enterprise AI context across Capture, Curate, Supply, and Renew.",
    docs: [
      { label: "FRAMEWORK.md", url: `${gh}/ContextOps/blob/main/FRAMEWORK.md` },
      { label: "README.md", url: `${gh}/ContextOps/blob/main/README.md` },
      { label: "DOCUMENT_MAP.md", url: `${gh}/ContextOps/blob/main/DOCUMENT_MAP.md` },
      { label: "framework.yaml", url: `${gh}/ContextOps/blob/main/framework.yaml` },
      { label: "agent-instructions/README.md", url: `${gh}/ContextOps/blob/main/agent-instructions/README.md` }
    ]
  },
  {
    id: "contextboundary",
    name: "ContextBoundary",
    kind: "specification",
    role: "Data egress and action governance",
    status: "1.6.0",
    repo: `${gh}/ContextBoundary`,
    summary: "Deployment-agnostic egress governance specification for AI data flows, jurisdiction, and vendor zones.",
    docs: [
      { label: "FRAMEWORK.md", url: `${gh}/ContextBoundary/blob/main/FRAMEWORK.md` },
      { label: "README.md", url: `${gh}/ContextBoundary/blob/main/README.md` },
      { label: "RATIONALE.md", url: `${gh}/ContextBoundary/blob/main/RATIONALE.md` },
      { label: "tier-classification.md", url: `${gh}/ContextBoundary/blob/main/tier-classification.md` },
      { label: "gdpr.md", url: `${gh}/ContextBoundary/blob/main/gdpr.md` },
      { label: "contextops-mapping.md", url: `${gh}/ContextBoundary/blob/main/contextops-mapping.md` },
      { label: "contextboundary-gw (reference gateway)", url: `${gh}/contextboundary-gw` }
    ]
  },
  {
    id: "sthala",
    name: "Sthala",
    kind: "reference implementation",
    role: "Governed runtime placement",
    status: "v0.1 Alpha",
    repo: `${gh}/Sthala`,
    summary: "Governed AI runtime placement reference. LLMs narrate; deterministic code computes.",
    docs: [
      { label: "SPEC.md", url: `${gh}/Sthala/blob/main/SPEC.md` },
      { label: "AGENTS.md", url: `${gh}/Sthala/blob/main/AGENTS.md` },
      { label: "CLAUDE.md", url: `${gh}/Sthala/blob/main/CLAUDE.md` },
      { label: "README.md", url: `${gh}/Sthala/blob/main/README.md` }
    ]
  },
  {
    id: "griha",
    name: "Griha",
    kind: "reference implementation",
    role: "Worked example for home and edge; applies Sthala's narrate/compute constraint",
    status: "proof of concept",
    repo: `${gh}/Griha`,
    summary: "Worked example for home and edge: governed capabilities composed into a running system. It applies ContextOps and ContextBoundary, and Sthala's narrate/compute constraint.",
    docs: [
      { label: "README.md", url: `${gh}/Griha/blob/main/README.md` }
    ]
  }
];

const docsPages = [
  ["index", "Docs"],
  ["what-is-context-stack", "What is Context Stack"],
  ["every-team", "Every team has its own AI"],
  ["plan-a-trial", "Plan a safe AI trial"],
  ["concepts", "Words you will see"],
  ["glossary", "Glossary"],
  ["support-tickets", "Support tickets"],
  ["run-the-tests", "Run the tests yourself"],
  ["connect-ai", "Connect your AI assistant"],
  ["how-we-test", "How we test"],
  ["known-limits", "Known limits"]
];

export const resources = [
  {
    uri: "context-stack://overview",
    name: "stack-overview",
    title: "Context Stack Overview",
    description: "Canonical overview of the Context Stack and project relationships.",
    mimeType: "text/markdown",
    text: stackOverview()
  },
  {
    uri: "context-stack://glossary",
    name: "glossary",
    title: "Canonical Glossary",
    description: "Single source of truth for terminology across the stack.",
    mimeType: "text/markdown",
    sourceUrl: `${raw}/context-stack/main/GLOSSARY.md`
  },
  {
    uri: "context-stack://decisions",
    name: "decisions",
    title: "Locked Decisions",
    description: "Cross-project decisions that should not be contradicted.",
    mimeType: "text/markdown",
    sourceUrl: `${raw}/context-stack/main/DECISIONS.md`
  },
  {
    uri: "context-stack://contextops/framework",
    name: "contextops-framework",
    title: "ContextOps Framework",
    description: "Core ContextOps framework specification.",
    mimeType: "text/markdown",
    sourceUrl: `${raw}/ContextOps/main/FRAMEWORK.md`
  },
  {
    uri: "context-stack://contextops/manifest",
    name: "contextops-manifest",
    title: "ContextOps Machine-Readable Manifest",
    description: "Structured model for ContextOps stages, practices, roles, and maturity levels.",
    mimeType: "application/yaml",
    sourceUrl: `${raw}/ContextOps/main/framework.yaml`
  },
  {
    uri: "context-stack://contextboundary/framework",
    name: "contextboundary-framework",
    title: "ContextBoundary Framework",
    description: "Core ContextBoundary specification.",
    mimeType: "text/markdown",
    sourceUrl: `${raw}/ContextBoundary/main/FRAMEWORK.md`
  },
  {
    uri: "context-stack://contextboundary/rationale",
    name: "contextboundary-rationale",
    title: "ContextBoundary Rationale",
    description: "Sovereignty gap, CLOUD Act, regulatory timing, and design decisions.",
    mimeType: "text/markdown",
    sourceUrl: `${raw}/ContextBoundary/main/RATIONALE.md`
  },
  {
    uri: "context-stack://contextboundary/gateway-conformance",
    name: "contextboundary-gateway-conformance",
    title: "ContextBoundary Gateway Conformance Report",
    description: "Generated conformance report for the ContextBoundary reference gateway. Regenerated and diff-gated in CI, so it cannot drift from the code.",
    mimeType: "text/markdown",
    sourceUrl: `${raw}/contextboundary-gw/main/test/conformance/CONFORMANCE.md`
  },
  {
    uri: "context-stack://sthala/spec",
    name: "sthala-spec",
    title: "Sthala Specification",
    description: "Architecture and six-layer pipeline specification.",
    mimeType: "text/markdown",
    sourceUrl: `${raw}/Sthala/main/SPEC.md`
  },
  {
    uri: "context-stack://griha/readme",
    name: "griha-readme",
    title: "Griha README",
    description: "Reference implementation overview.",
    mimeType: "text/markdown",
    sourceUrl: `${raw}/Griha/main/README.md`
  },
  ...docsPages.map(([slug, title]) => ({
    uri: `context-stack://docs/${slug}`,
    name: `docs-${slug}`,
    title,
    description: "Read-only Context Stack documentation.",
    mimeType: "text/markdown",
    sourceUrl: `https://context-stack.org/docs/${slug}.md`,
    followRedirects: false
  }))
];

export const glossary = [
  { term: "Context Stack", definition: COMPOSITION.oneLine },
  { term: "ContextOps", definition: "Organizational context governance for enterprise AI systems." },
  { term: "ContextBoundary", definition: "Deployment-agnostic egress governance for AI data flows." },
  { term: "Sthala", definition: "The Context Stack's reference implementation for runtime placement: LLMs narrate, deterministic code computes." },
  { term: "Griha", definition: "A reference implementation: governed capabilities composed into a running system." },
  { term: "Egress Tier", definition: "Classification of where data is permitted to flow. Use Egress Tier, never Privacy Tier." },
  { term: "Spine", definition: "ContextOps lifecycle: Capture, Curate, Supply, Renew." },
  { term: "Triad", definition: "ContextOps pillars: People, Process, Context." },
  { term: "Narrate/Compute Split", definition: "LLMs handle interpretation and narration; deterministic code owns computation and side effects." }
];

export function findProject(idOrName) {
  if (!idOrName) return undefined;
  const needle = String(idOrName).toLowerCase().replace(/[^a-z0-9]/g, "");
  return projects.find((project) => {
    const id = project.id.toLowerCase().replace(/[^a-z0-9]/g, "");
    const name = project.name.toLowerCase().replace(/[^a-z0-9]/g, "");
    return id === needle || name === needle;
  });
}

export function findResource(uri) {
  return resources.find((resource) => resource.uri === uri);
}

export function stackOverview() {
  const rows = projects
    .map((project) => `- ${project.name}: ${project.kind}. ${project.role}. Status: ${project.status}. Repo: ${project.repo}`)
    .join("\n");

  return `# Context Stack\n\n> ${SERVER.doctrine}\n\n${COMPOSITION.oneLine}\n\nThe composition is defined once, in COMPOSITION.md: ${COMPOSITION.statement}\n\nThe Context Stack is an open-source AI governance stack under github.com/context-stack-org. It separates interpretation from authority: intelligence proposes, governance validates, execution authorizes.\n\n${rows}\n- contextboundary-gw: reference implementation. Reference gateway and conformance suite. Status: v2.7.0. Repo: ${gh}/contextboundary-gw\n`;
}
