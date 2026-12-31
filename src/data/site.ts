import type { SiteConfig } from './types'

/**
 * Global site content: identity, hero, about, contact and social links.
 * Edit this file to change any of the text that isn't a project, post,
 * skill or role.
 */
export const site: SiteConfig = {
  name: 'Anurag Mishra',
  role: 'Senior AI Engineer & Data Scientist',
  headline: 'Building intelligent systems that solve real-world problems.',
  subtitle: ['Senior AI Engineer', 'Applied AI', 'Machine Learning', 'Generative AI'],
  intro:
    'Senior AI Engineer with 9+ years shipping production ML — from fine-tuned vision-language models and enterprise RAG to multi-agent systems — across lending, banking, retail and telecom.',
  currently: {
    label: 'Senior MLE, LLM at Credit Acceptance',
  },
  location: 'India · Remote',
  yearsOfExperience: '9+',
  highlights: [
    { value: '9+', label: 'Years building production ML systems' },
    { value: '$2M+', label: 'Annual impact from a single AI platform' },
    { value: '13K+', label: 'Daily users on an enterprise RAG system' },
    { value: '3', label: 'Cloud and ML professional certifications' },
  ],

  photo: {
    src: 'images/anurag-mishra.webp',
    alt: 'Portrait of Anurag Mishra',
  },

  // Replace YOUR_FILE_ID with your Google Drive file id. In Drive: Share →
  // "Anyone with the link" → Viewer, then copy the link. Opens in a new tab.
  resume: {
    url: 'https://drive.google.com/file/d/1_NNd-hs5n_lJmBcLBK_uTPJM1hfpaLP2/view?usp=sharing',
    label: 'Résumé',
  },

  about: {
    paragraphs: [
      'I take ideas from notebook to production — systems people rely on daily that are measurable, observable and cost-efficient. I care about first principles: why a model behaves as it does, where latency goes, and what a metric really measures.',
    ],
    facts: [
      { label: 'Experience', value: '9+ years' },
      { label: 'Focus', value: 'LLMs, VLMs, RAG, Agents' },
      { label: 'Domains', value: 'Lending, Banking, Retail, Telecom' },
      { label: 'Certified', value: 'Azure DS · Databricks ML Pro · AWS' },
    ],
  },

  contact: {
    heading: 'Have an interesting problem? Let’s build something meaningful.',
    body: 'Happy to talk about applied AI, production ML, or an idea you’re exploring. Email is the best way to reach me.',
  },

  socials: {
    github: 'https://github.com/anurag-mishra899',
    linkedin: 'https://www.linkedin.com/in/anurag-mishra-660961b7',
    email: 'anurag.mishra899@gmail.com',
    medium: 'https://medium.com/@anuragmishra_27746',
  },

  // Update if you deploy to a different URL (also update index.html, robots.txt and sitemap.xml).
  url: 'https://anurag-mishra899.github.io/',
}
