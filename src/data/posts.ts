import type { Post } from './types'

/**
 * Blog posts & technical writing.
 *
 * Each post links out to wherever it is published (Medium, Substack, dev.to,
 * a personal blog…). Nothing here is hosted on this site.
 *
 * ─ Publish a draft: set `status: 'published'`, add the `date` (YYYY-MM-DD)
 *                   and the real `url`. Optionally add `coverImage` and `readingTime`.
 * ─ Add a post:     copy an object, give it a unique `id`.
 *
 * Posts are sorted automatically: published (newest first), then drafts.
 * The entries below are planned articles — they are drafts, not published work.
 */
export const posts: Post[] = [
  {
    id: 'llm-inference-first-principles',
    title: 'LLM Inference from First Principles',
    excerpt:
      'What actually happens between a prompt and a token: prefill versus decode, why generation is memory-bound, and the arithmetic that decides your latency and cost.',
    tags: ['LLM Inference', 'Systems'],
    status: 'draft',
  },
  {
    id: 'kv-cache-paged-attention',
    title: 'KV Cache and PagedAttention, Explained',
    excerpt:
      'How the key–value cache trades memory for speed, why fragmentation wastes GPU memory, and how PagedAttention borrows ideas from operating systems to fix it.',
    tags: ['vLLM', 'Attention', 'GPU'],
    status: 'draft',
  },
  {
    id: 'fine-tuning-small-language-models',
    title: 'Fine-tuning Small Language Models That Actually Ship',
    excerpt:
      'A practical guide to LoRA and QLoRA for narrow tasks: dataset design, loss weighting, evaluation that catches regressions, and when not to fine-tune at all.',
    tags: ['Fine-tuning', 'LoRA', 'SLMs'],
    status: 'draft',
  },
  {
    id: 'production-ready-ai-agents',
    title: 'Building Production-Ready AI Agents',
    excerpt:
      'Moving agents beyond demos: typed tools, bounded autonomy, human-in-the-loop checkpoints, tracing, and evaluating behaviour rather than single answers.',
    tags: ['Agents', 'LangGraph', 'Reliability'],
    status: 'draft',
  },
  {
    id: 'rag-architecture-evaluation',
    title: 'RAG Architecture and Evaluation',
    excerpt:
      'Chunking, hybrid retrieval and re-ranking choices — and how to measure retrieval and answer quality separately so you know which part to fix.',
    tags: ['RAG', 'Retrieval', 'Evaluation'],
    status: 'draft',
  },

  // Example of a published post — copy this shape when you publish:
  // {
  //   id: 'my-article',
  //   title: 'My Article',
  //   excerpt: 'One or two sentences that make someone want to read it.',
  //   date: '2027-01-15',
  //   tags: ['LLMs'],
  //   coverImage: 'covers/my-article.jpg', // optional, file in /public/covers
  //   url: 'https://medium.com/@anuragmishra_27746/my-article',
  //   readingTime: '8 min read',
  //   status: 'published',
  // },
]
