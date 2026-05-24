export interface ProjectCaseStudy {
  slug: string;
  title: string;
  summary: string;
  category: string;
  timeframe: string;
  problem: string;
  constraints: string[];
  architecture: string[];
  impact: string[];
  tools: string[];
  featured: boolean;
  confidentialityNote?: string;
}

export interface ResearchItem {
  slug: string;
  title: string;
  summary: string;
  format: "Lab Note" | "Paper Notes" | "Benchmark" | "Prototype";
  status: "Live" | "In Progress" | "Planned";
  focus: string[];
  href?: string;
}

export interface SearchDocument {
  id: string;
  type: "Post" | "Project" | "Research";
  title: string;
  description: string;
  href: string;
  keywords: string[];
}

export const projects: ProjectCaseStudy[] = [
  {
    slug: "enterprise-llm-workflows",
    title: "Enterprise LLM Workflows for Regulated Operations",
    summary:
      "A sanitized case study on designing agentic LLM workflows with retrieval, guardrails, and human review for high-stakes internal operations.",
    category: "Enterprise AI / LLM Systems",
    timeframe: "Current",
    problem:
      "Teams needed faster access to trustworthy answers and multi-step assistance without sacrificing auditability or operational controls.",
    constraints: [
      "Regulated environment with strict governance expectations",
      "Latency and reliability requirements for production usage",
      "Need for traceable tool use, retrieval provenance, and human handoff",
    ],
    architecture: [
      "Orchestrated agent flows with constrained tool access",
      "Retrieval layer for policy-aware context assembly",
      "Evaluation and review checkpoints for risky or low-confidence outputs",
    ],
    impact: [
      "Improved internal workflow efficiency for knowledge-heavy tasks",
      "Created a reusable architecture pattern for future LLM use cases",
      "Shifted prototypes into a production-minded delivery model",
    ],
    tools: ["Python", "LLMs", "RAG", "Prompt Engineering", "Evaluation", "AWS"],
    featured: true,
    confidentialityNote:
      "Details are intentionally generalized to respect enterprise confidentiality while still showing design approach and scope.",
  },
  {
    slug: "distracted-driving-detection",
    title: "Distracted Driving Detection Pipeline",
    summary:
      "A computer vision system built to detect distracted driving behavior with production-grade model performance and decision support value.",
    category: "Applied ML / Computer Vision",
    timeframe: "Allstate India",
    problem:
      "Insurance and safety workflows needed a reliable way to detect risky driving behavior from image-based inputs at scale.",
    constraints: [
      "High recall expectations for risky-event detection",
      "Operational need for robust predictions across real-world image quality",
      "Clear model behavior required for downstream business adoption",
    ],
    architecture: [
      "Supervised deep learning image classification pipeline",
      "Data preparation and augmentation strategy for real-world variance",
      "Evaluation workflow centered on recall-heavy operating thresholds",
    ],
    impact: [
      "Reached high recall performance in production-oriented evaluation",
      "Reduced manual review burden for safety-focused workflows",
      "Demonstrated how ML systems can support insurance decision pipelines",
    ],
    tools: ["Python", "TensorFlow", "Computer Vision", "Model Evaluation"],
    featured: true,
  },
  {
    slug: "knowledge-graph-automation",
    title: "Knowledge Graph Automation for Enterprise Search",
    summary:
      "A knowledge extraction and graph-building system to improve discoverability across large internal document and process landscapes.",
    category: "NLP / Knowledge Systems",
    timeframe: "Wipro Holmes",
    problem:
      "Teams struggled to navigate fragmented enterprise knowledge spread across documents, entities, and workflow-specific terminology.",
    constraints: [
      "Messy unstructured inputs with domain-specific language",
      "Need for useful entity linking without full manual curation",
      "System had to be pragmatic enough to support real workflow automation",
    ],
    architecture: [
      "NLP pipeline for entity extraction and relation discovery",
      "Graph-oriented representation layer for connected knowledge",
      "Automation hooks to surface relevant context inside business workflows",
    ],
    impact: [
      "Improved retrieval quality for enterprise knowledge lookup",
      "Reduced friction in navigating large internal information systems",
      "Created a foundation for downstream automation use cases",
    ],
    tools: ["Python", "NLP", "Knowledge Graphs", "Automation"],
    featured: true,
  },
];

export const researchItems: ResearchItem[] = [
  {
    slug: "llm-evals-lab",
    title: "LLM Evaluation Playbook",
    summary:
      "A living set of notes on how to evaluate LLM systems beyond prompt demos, including task design, failure analysis, and regression tracking.",
    format: "Lab Note",
    status: "Live",
    focus: ["Evaluation", "Safety", "LLM Systems"],
    href: "/blog/evaluating-llm-systems",
  },
  {
    slug: "rag-bench-notes",
    title: "RAG Benchmark Notes",
    summary:
      "Structured notes on chunking, reranking, retrieval quality, and what actually changes answer quality in production RAG systems.",
    format: "Benchmark",
    status: "Live",
    focus: ["RAG", "Search", "Benchmarks"],
    href: "/blog/rag-beyond-naive",
  },
  {
    slug: "agent-systems-lab",
    title: "Agent Systems Design Notebook",
    summary:
      "A research surface for documenting orchestration patterns, guardrails, task decomposition, and when multi-agent systems are actually justified.",
    format: "Paper Notes",
    status: "In Progress",
    focus: ["Agents", "Tool Use", "Architecture"],
    href: "/blog/multi-agent-systems-design",
  },
  {
    slug: "inference-optimization-prototype",
    title: "Inference Optimization Prototype Log",
    summary:
      "A running prototype log covering batching, latency budgeting, and practical inference tradeoffs for enterprise-scale LLM serving.",
    format: "Prototype",
    status: "Planned",
    focus: ["Inference", "Performance", "Infrastructure"],
    href: "/blog/scaling-llm-inference",
  },
];

export function getFeaturedProjects(limit = 3): ProjectCaseStudy[] {
  return projects.filter((project) => project.featured).slice(0, limit);
}

export function getSearchDocuments(): SearchDocument[] {
  const projectDocs = projects.map((project) => ({
    id: `project:${project.slug}`,
    type: "Project" as const,
    title: project.title,
    description: project.summary,
    href: `/projects#${project.slug}`,
    keywords: [project.category, ...project.tools],
  }));

  const researchDocs = researchItems.map((item) => ({
    id: `research:${item.slug}`,
    type: "Research" as const,
    title: item.title,
    description: item.summary,
    href: item.href ?? `/research#${item.slug}`,
    keywords: [item.format, item.status, ...item.focus],
  }));

  return [...projectDocs, ...researchDocs];
}
