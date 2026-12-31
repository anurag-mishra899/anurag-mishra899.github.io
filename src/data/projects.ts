import type { Project } from './types'

/**
 * Featured projects.
 *
 * ─ Add a project:    copy one object below, give it a unique `id`, edit the fields.
 * ─ Remove a project: delete its object.
 * ─ Reorder:          move objects up or down. `featured: true` opens a card by default (all start closed to keep the page short).
 *
 * Metrics marked `placeholder: true` render in a muted style so you can see what
 * still needs real numbers. Remove the flag once the value is final.
 *
 * Repository links are placeholders — replace `yourusername/project-name`
 * with the real repository for each project.
 */
export const projects: Project[] = [
  {
    id: 'document-intelligence',
    title: 'Financial Document Intelligence',
    category: 'Document AI · Multimodal',
    year: '2026',
    description:
      'An end-to-end multimodal pipeline that classifies, segments and extracts structured data from unstructured financial documents, and flags signs of tampering.',
    problem:
      'Lending decisions depend on pay stubs, bank statements, IDs and utility bills that arrive as photos, scans and PDFs in hundreds of layouts. Manual review is slow, inconsistent and an easy target for forged or manipulated documents.',
    approach: [
      'Page-level classification and segmentation to split multi-document uploads into typed units.',
      'Vision-language extraction into strict JSON schemas, with field-level validation and cross-document consistency checks.',
      'Tamper and synthetic-content signals combined into a single risk score for review prioritisation.',
      'Conformal prediction to calibrate confidence, routing only uncertain cases to human reviewers.',
    ],
    stack: ['PyTorch', 'Qwen-VL', 'Gemma', 'Databricks', 'MLflow', 'FastAPI', 'vLLM'],
    metrics: [
      { value: '$2M+', label: 'Annual business impact' },
      { value: '5+', label: 'Document families supported' },
      { value: 'XX%', label: 'Field-level extraction accuracy', placeholder: true },
    ],
    links: {
      github: 'https://github.com/yourusername/document-intelligence',
      caseStudy: 'https://github.com/yourusername/document-intelligence#readme',
    },
  },
  {
    id: 'vlm-finetuning',
    title: 'Fine-tuning Small Language & Vision Models',
    category: 'Fine-tuning · VLMs',
    year: '2025',
    description:
      'A reproducible recipe for adapting small open models to narrow enterprise tasks with LoRA/QLoRA — from dataset curation to evaluation and deployment.',
    problem:
      'General-purpose models are expensive to serve and often ignore domain conventions such as SOP-compliant summaries or document-specific fields. Teams need models that are small, private and reliably structured.',
    approach: [
      'Curated instruction datasets with schema-constrained targets and hard-negative examples.',
      'Parameter-efficient fine-tuning (LoRA, QLoRA, Unsloth) with multi-task objectives and token-weighted loss on critical fields.',
      'Task-specific evaluation harness tracking exact-match, schema validity and hallucination rate per release.',
      'Experiment tracking, model registry and CI/CD promotion across environments.',
    ],
    stack: ['PyTorch', 'Hugging Face PEFT', 'Unsloth', 'Mistral 7B', 'Phi-3', 'Azure ML', 'MLflow'],
    metrics: [
      { value: '60%', label: 'Agent productivity improvement' },
      { value: '40%', label: 'Reduction in wrap-up time' },
      { value: '$2M', label: 'Annual operational savings' },
    ],
    links: {
      github: 'https://github.com/yourusername/slm-finetuning',
    },
  },
  {
    id: 'enterprise-rag',
    title: 'Enterprise Knowledge Assistant',
    category: 'RAG · Knowledge Systems',
    year: '2024',
    description:
      'A production retrieval-augmented assistant that lets thousands of branch employees ask natural-language questions over policies, circulars and bulletins.',
    problem:
      'Staff across thousands of branches spent minutes searching SharePoint for the right policy clause — often in long PDFs full of tables and flowcharts — leading to slow, inconsistent answers for customers.',
    approach: [
      'Ingestion pipelines that parse complex PDFs, preserve tables and apply recursive, structure-aware chunking.',
      'Hybrid retrieval (BM25 + dense embeddings) followed by cross-encoder re-ranking.',
      'Grounded generation with citations and an offline evaluation set for retrieval and answer quality.',
      'Fault-tolerant serving with rate limiting, regional load balancing and graceful degradation.',
    ],
    stack: ['Azure OpenAI', 'Azure AI Search', 'LangChain', 'FastAPI', 'AKS', 'Azure Data Factory'],
    metrics: [
      { value: '13K+', label: 'Daily active users' },
      { value: '<30s', label: 'Time to answer, down from 5–10 min' },
      { value: '+55%', label: 'Retrieval accuracy' },
    ],
    links: {
      github: 'https://github.com/yourusername/enterprise-rag',
      demo: 'https://yourusername.github.io/enterprise-rag-demo',
    },
  },
  {
    id: 'agentic-workflows',
    title: 'Multi-Agent Review Workflows',
    category: 'Agentic AI',
    year: '2026',
    description:
      'A framework of specialised agents that investigate a case together — each checking one class of evidence — and escalate to a human when confidence is low.',
    problem:
      'Single-prompt LLM pipelines struggle with investigations that need several independent checks, tool use and an auditable trail of reasoning before a decision is made.',
    approach: [
      'Graph-based orchestration with specialised agents for identity, income, document integrity and cross-document consistency.',
      'Typed tool interfaces and structured outputs so every agent step is validated and replayable.',
      'Explicit human-in-the-loop checkpoints driven by calibrated confidence, not fixed thresholds.',
      'Tracing and offline evaluation on labelled cases to catch regressions before release.',
    ],
    stack: ['LangGraph', 'LangChain', 'Pydantic', 'FastAPI', 'Redis', 'PostgreSQL'],
    metrics: [
      { value: 'XX%', label: 'Reduction in manual review time', placeholder: true },
      { value: 'XX', label: 'Fraud patterns covered', placeholder: true },
      { value: '100%', label: 'Decisions with an auditable trace', placeholder: true },
    ],
    links: {
      github: 'https://github.com/yourusername/agentic-workflows',
    },
  },
  {
    id: 'inference-optimization',
    title: 'LLM Inference Optimisation',
    category: 'ML Systems · Inference',
    year: '2026',
    description:
      'A serving stack for real-time document and language workloads, tuned for latency and cost with continuous batching, speculative decoding and autoscaling.',
    problem:
      'Real-time document processing needs predictable latency under bursty traffic. Naïve model serving wastes GPU memory, underutilises hardware and scales poorly.',
    approach: [
      'vLLM serving with PagedAttention and continuous batching to maximise GPU utilisation.',
      'Speculative decoding with a small draft model to cut time-per-output-token.',
      'Queue-depth-based autoscaling and request prioritisation for real-time versus batch jobs.',
      'Load-testing harness reporting p50/p95 latency, throughput and cost per 1K requests.',
    ],
    stack: ['vLLM', 'PyTorch', 'Kubernetes', 'Docker', 'Prometheus', 'FastAPI'],
    metrics: [
      { value: 'XX%', label: 'p95 latency reduction', placeholder: true },
      { value: 'X×', label: 'Throughput per GPU', placeholder: true },
      { value: 'XX%', label: 'Lower cost per request', placeholder: true },
    ],
    links: {
      github: 'https://github.com/yourusername/llm-inference-optimization',
      caseStudy: 'https://github.com/yourusername/llm-inference-optimization#readme',
    },
  },
]
