import type { Education, Role } from './types'

/** Professional experience, most recent first. */
export const experience: Role[] = [
  {
    company: 'Credit Acceptance',
    title: 'Senior MLE — LLM',
    start: 'Jun 2026',
    end: 'Present',
    location: 'Remote',
    summary: 'Automated funding pre-approval and financial document fraud detection.',
    highlights: [
      'Architected an end-to-end AI platform for loan funding pre-approval — classification, segmentation, extraction and fraud detection across unstructured financial documents — contributing $2M+ in annual business impact.',
      'Built a domain-specialised multi-agent framework detecting tampering, synthetic content, identity mismatches and income manipulation.',
      'Fine-tuned vision-language models (Gemma, Qwen) on PII-sensitive documents with LoRA, Unsloth, multi-task learning and token-weighted loss on Databricks.',
      'Shipped inference services with autoscaling, dynamic batching and speculative decoding, plus conformal prediction for calibrated, risk-based decisioning.',
    ],
  },
  {
    company: 'EY GDS',
    title: 'Manager — AI/ML Engineering',
    start: 'Feb 2022',
    end: 'Jun 2026',
    location: 'Hybrid',
    summary: 'Enterprise GenAI systems for banking and contact-centre automation.',
    highlights: [
      'Led a production RAG assistant for 3,000+ bank branches serving 13K–15K daily users, cutting query resolution from 5–10 minutes to under 30 seconds.',
      'Improved retrieval accuracy by 55% with hybrid search, cross-encoder re-ranking and structure-aware chunking over 6K–7K complex PDFs.',
      'Fine-tuned Mistral 7B and Phi-3 for SOP-aligned post-call summaries — 60% higher agent productivity and $2M in annual savings.',
      'Designed fault-tolerant serving on AKS that reduced downtime by 50%, with MLflow and Azure DevOps MLOps workflows.',
    ],
  },
  {
    company: 'Deloitte (Office of US)',
    title: 'Consultant — AI/ML',
    start: 'Feb 2021',
    end: 'Feb 2022',
    location: 'Remote',
    highlights: [
      'Built LayoutLM- and BERT-based extraction pipelines that reduced manual data entry by 80% (200+ hours/month).',
      'Deployed batch inference on Azure Databricks with the MLflow Model Registry, CI/CD and A/B testing, lowering operational cost by 70%.',
      'Improved demand forecast accuracy by 45% with hierarchical XGBoost, LightGBM and SARIMA ensembles.',
    ],
  },
  {
    company: 'Virtusa Polaris',
    title: 'Machine Learning Engineer',
    start: 'Jun 2018',
    end: 'Feb 2021',
    location: 'Hybrid',
    highlights: [
      'Scaled a trade-classification system from 15K to 1M classifications/hour (66×) while holding 95% accuracy.',
      'Built spaCy NER and rule-based NLP pipelines to validate PnL commentary, improving quality by 80%.',
    ],
  },
]

export const education: Education[] = [
  {
    school: 'National Institute of Technology, Manipur',
    degree: 'B.Tech, Information Technology',
    start: '2014',
    end: '2018',
  },
]
