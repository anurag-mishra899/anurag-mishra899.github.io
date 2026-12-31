import type { SkillCategory } from './types'

/** Technical expertise, grouped by area. Keep each list short and honest. */
export const skills: SkillCategory[] = [
  {
    title: 'AI/ML & Deep Learning',
    summary: 'Supervised learning, forecasting and NLP — the foundations behind every applied system.',
    items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'XGBoost', 'LightGBM', 'spaCy'],
  },
  {
    title: 'Generative AI & LLMs',
    summary: 'Designing LLM applications with structured outputs, guardrails and measurable quality.',
    items: ['Azure OpenAI', 'AWS Bedrock', 'Vertex AI', 'Prompt design', 'Structured generation'],
  },
  {
    title: 'Computer Vision & VLMs',
    summary: 'Document understanding and multimodal extraction from scans, photos and PDFs.',
    items: ['Qwen-VL', 'Gemma', 'LayoutLM', 'OCR pipelines', 'Document segmentation'],
  },
  {
    title: 'RAG & Agentic AI',
    summary: 'Retrieval systems and multi-agent workflows built for reliability, not demos.',
    items: ['LangGraph', 'LangChain', 'LlamaIndex', 'CrewAI', 'AutoGen', 'Hybrid search'],
  },
  {
    title: 'Fine-tuning & Model Optimisation',
    summary: 'Adapting small open models to narrow tasks and calibrating how much to trust them.',
    items: ['LoRA / QLoRA', 'PEFT', 'Unsloth', 'Multi-task learning', 'Conformal prediction'],
  },
  {
    title: 'ML Systems & Inference',
    summary: 'Serving, scaling and operating models with sensible latency and cost.',
    items: ['vLLM', 'Speculative decoding', 'Dynamic batching', 'Kubernetes', 'Docker', 'MLflow'],
  },
]

/** The short "core toolkit" line shown under the categories. */
export const coreTools = ['Python', 'PyTorch', 'Databricks', 'vLLM', 'FastAPI', 'Azure', 'AWS', 'GCP']

export const certifications = [
  'Microsoft Certified: Azure Data Scientist Associate',
  'Databricks Certified Machine Learning Professional',
  'AWS Certified Developer – Associate',
]
