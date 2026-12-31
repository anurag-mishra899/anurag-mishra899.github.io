/**
 * Content types for the portfolio.
 *
 * Every piece of content on the site lives in `src/data/*`. The UI components
 * only read from these files, so you can add, edit or remove content without
 * touching any component code.
 */

export interface SocialLinks {
  github: string
  linkedin: string
  email: string
  /** Optional: shown in the Writing section as "All writing →" */
  medium?: string
}

export interface SiteConfig {
  name: string
  role: string
  headline: string
  subtitle: string[]
  intro: string
  /** Short line shown in the hero, e.g. current role. Set to `undefined` to hide. */
  currently?: { label: string; href?: string }
  location?: string
  yearsOfExperience: string
  /** Headline figures shown in the hero's "At a glance" panel. */
  highlights: { value: string; label: string }[]
  /**
   * Portrait shown in the hero. Path relative to /public (e.g. "images/me.webp")
   * or an absolute URL. Remove `photo` to show a reserved placeholder instead.
   */
  photo?: { src: string; alt: string }
  /**
   * Résumé link used in the header, hero, contact section and footer. Opens in
   * a new tab. Usually a Google Drive share link; a file in /public also works.
   * Remove `resume` to hide every résumé link.
   */
  resume?: { url: string; label?: string }
  about: {
    paragraphs: string[]
    /** Small fact list shown beside the About copy. */
    facts: { label: string; value: string }[]
  }
  contact: {
    heading: string
    body: string
  }
  socials: SocialLinks
  /** Public URL of the deployed site, used for canonical/OG tags. */
  url: string
}

export interface ProjectMetric {
  value: string
  label: string
  /**
   * Mark a metric as a placeholder. It renders in a muted style with a hint,
   * so it's obvious which numbers still need real values.
   */
  placeholder?: boolean
}

export interface Project {
  /** Unique, URL-safe id. Used for anchors and accessibility ids. */
  id: string
  title: string
  /** Short category label, e.g. "Multimodal AI". */
  category: string
  /** One or two sentences shown on the collapsed card. */
  description: string
  problem: string
  /** Technical approach. Each item renders as one step. */
  approach: string[]
  stack: string[]
  metrics: ProjectMetric[]
  links: {
    /** Required: every project has its own repository. */
    github: string
    demo?: string
    caseStudy?: string
  }
  /** Year or date range shown on the card. */
  year?: string
  /** Open this card by default. Leave off to keep the page short. */
  featured?: boolean
}

export type PostStatus = 'published' | 'draft'

export interface Post {
  id: string
  title: string
  excerpt: string
  /** ISO date (YYYY-MM-DD). Leave undefined for unpublished drafts. */
  date?: string
  tags: string[]
  /**
   * Optional cover image. Use an absolute URL, or a path relative to /public
   * (e.g. "covers/kv-cache.jpg"). When omitted, a generated cover is drawn.
   */
  coverImage?: string
  /** External article URL (Medium, Substack, personal blog, …). */
  url?: string
  /** `draft` posts render as "In progress" and are not linked. */
  status: PostStatus
  /** Estimated reading time, e.g. "12 min read". */
  readingTime?: string
}

export interface SkillCategory {
  title: string
  summary: string
  items: string[]
}

export interface Role {
  company: string
  title: string
  start: string
  end: string
  location?: string
  summary?: string
  highlights: string[]
}

export interface Education {
  school: string
  degree: string
  start: string
  end: string
  note?: string
}
