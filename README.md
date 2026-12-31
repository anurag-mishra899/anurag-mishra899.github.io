# Anurag Mishra — Portfolio

Personal portfolio for **Anurag Mishra, Senior AI Engineer & Data Scientist**.
A fast, static, single-page site built with React, TypeScript, Vite and Tailwind CSS, deployed to GitHub Pages.

- Clean, institutional engineering-school look: white page, cardinal-red accent, Source Sans 3 / Source Serif 4 type, square buttons and alternating white and light-grey bands
- White by default, with an optional dark theme the visitor can switch on
- Every piece of content lives in `src/data/`, so you never need to edit a component to update the site
- No backend, no database, no paid services, no third-party requests at runtime (fonts are self-hosted)
- Works at `https://<username>.github.io/` **and** at `https://<username>.github.io/<repo>/`

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ locally
```

Requires Node 20.19+ (Node 22 recommended).

---

## Updating content

| What                                   | File                     |
| -------------------------------------- | ------------------------ |
| Name, headline, intro, hero figures, portrait, résumé link, About, Contact, social links | `src/data/site.ts`       |
| Projects                               | `src/data/projects.ts`   |
| Blog posts / articles                  | `src/data/posts.ts`      |
| Skills, core toolkit, certifications   | `src/data/skills.ts`     |
| Experience and education               | `src/data/experience.ts` |
| Types for all of the above             | `src/data/types.ts`      |

TypeScript checks every entry against its type, so a missing field or a typo fails `npm run build` instead of breaking the live site.

### Portrait and résumé

Both are set in `src/data/site.ts`:

```ts
photo: {
  src: 'images/anurag-mishra.webp',   // file in public/images/, or an absolute URL
  alt: 'Portrait of Anurag Mishra',
},
resume: {
  url: 'https://drive.google.com/file/d/YOUR_FILE_ID/view?usp=sharing',
  label: 'Résumé',
},
```

- **Résumé (Google Drive):** upload the PDF to Drive, choose **Share → General access → Anyone with the link (Viewer)**, copy the link and paste it as `url`. Every résumé link opens it in a new tab: header, hero, contact section, footer and mobile menu. Until you do this, the links point to a placeholder and won't open a real file.
- **Photo:** shown as a round portrait in the hero. Use a square-ish image of at least 450 px (WebP or JPEG, under 150 KB); it's cropped to a circle with the face near the top. Remove `photo` to show initials instead.
- Remove `resume` to hide every résumé link.

### Add a project

Copy an existing object in `src/data/projects.ts` and edit it:

```ts
{
  id: 'my-project',                      // unique, URL-safe
  title: 'My Project',
  category: 'RAG · Search',
  year: '2027',
  description: 'One or two sentences shown on the collapsed card.',
  problem: 'What problem it solves and for whom.',
  approach: ['Step one…', 'Step two…'],
  stack: ['Python', 'PyTorch', 'vLLM'],
  metrics: [
    { value: '42%', label: 'Lower latency' },
    { value: 'XX', label: 'Not measured yet', placeholder: true }, // shown muted until you remove `placeholder`
  ],
  links: {
    github: 'https://github.com/anurag-mishra899/my-project', // required
    demo: 'https://…',                   // optional
    caseStudy: 'https://…',              // optional
  },
}
```

Remove a project by deleting its object. Projects appear in the order they're listed in the file. All cards start closed to keep the page short; add `featured: true` to open one by default.

> **Before you go live:** the repository links in `projects.ts` are placeholders
> (`https://github.com/yourusername/...`), and metrics marked `placeholder: true` show as `XX`.
> Replace both with real values.

### Publish a blog post

The five posts in `src/data/posts.ts` are **drafts**: they show as "In progress / Coming soon" and aren't clickable. When an article is published, update its entry:

```ts
{
  id: 'kv-cache-paged-attention',
  title: 'KV Cache and PagedAttention, Explained',
  excerpt: '…',
  date: '2027-02-10',                   // YYYY-MM-DD
  tags: ['vLLM', 'Attention'],
  url: 'https://medium.com/@anuragmishra_27746/…', // external article
  coverImage: 'covers/kv-cache.jpg',    // optional: put the file in public/covers/
  readingTime: '9 min read',            // optional
  status: 'published',
}
```

Published posts appear first, newest first. Posts without a `coverImage` get a generated, theme-aware cover, so you don't need images.

### Change the colours or fonts

The design tokens are at the top of `src/index.css`:

| Token | Light | Used for |
| --- | --- | --- |
| `--accent` | `#8c1515` (cardinal red) | Buttons, kickers, rules, key figures |
| `--ink` | `#2e2d29` | Body text and headings |
| `--muted` | `#53565a` | Secondary text |
| `--fog` | `#f4f4f4` | Alternating section bands |
| `--band` / `--footer` | `#8c1515` / `#2e2d29` | Contact band and footer |

The `.dark` block holds the dark palette. Fonts (Source Sans 3 for text and headings, Source Serif 4 for the name, hero headline and figures) are self-hosted through `@fontsource-variable` and imported in `src/main.tsx`. Hero figures in the "At a glance" panel come from `highlights` in `src/data/site.ts`.

---

## Deploying to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys the site on every push to `main`.

### 1. Create the repository

For a site at **`https://<username>.github.io/`**, the repository **must** be named exactly `<username>.github.io`, for example `anurag-mishra899.github.io`.

A repository with any other name, e.g. `portfolio`, is published at `https://<username>.github.io/portfolio/`. That works too: the workflow detects it and sets the base path for you.

### 2. Push the code

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<username>/<username>.github.io.git
git push -u origin main
```

### 3. Turn on GitHub Pages

In the repository, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

That's the only manual step. Open the **Actions** tab to watch the run; when it finishes, the site is live at the URL shown in the deploy job.

### How the base path works

Vite has to know which URL path the site is served from, otherwise CSS and JS files return 404:

- `vite.config.ts` reads `base` from the `BASE_PATH` environment variable (default `/`).
- The workflow sets `BASE_PATH=/` for `<username>.github.io` repositories and `BASE_PATH=/<repo>/` for any other repository.
- To test a project-site build locally: `BASE_PATH=/portfolio/ npm run build && npx vite preview --base /portfolio/`

### Routing

The site is a single page that navigates with in-page anchors (`#projects`, `#writing`, …), so it needs no client-side router and no server rewrites. The build also copies `index.html` to `404.html`, so a mistyped URL still loads the site instead of GitHub's error page. `public/.nojekyll` stops GitHub from running Jekyll on the output.

### Custom domain (optional)

Add a `public/CNAME` file containing your domain (e.g. `anuragmishra.dev`), configure DNS as described in GitHub's Pages docs, and update the URLs listed in the next section.

---

## SEO and sharing

- Title, description, Open Graph and Twitter tags, canonical URL and JSON-LD `Person` data are in `index.html`.
- `public/og-image.png` (1200×630) is the social share preview. `public/apple-touch-icon.png` and `public/favicon.svg` are the icons.
- `public/robots.txt` and `public/sitemap.xml` are included.

If the site's URL is not `https://anurag-mishra899.github.io/`, update it in `index.html`, `public/robots.txt`, `public/sitemap.xml` and `src/data/site.ts`.

To regenerate the share image and touch icon after changing the headline, run `npm run og`. It needs Playwright installed (`npm i -D playwright && npx playwright install chromium`).

---

## Project structure

```
├── .github/workflows/deploy.yml   # build + deploy to GitHub Pages on push to main
├── public/                        # copied as-is: portrait, icons, OG image, robots, sitemap, .nojekyll
├── scripts/generate-images.mjs    # regenerates og-image.png and apple-touch-icon.png
├── src/
│   ├── data/                      # ← all content lives here
│   ├── components/                # Header, Hero, About, Projects/ProjectCard, Writing/PostCard,
│   │                              #   CoverArt, Expertise, Experience, Contact, Footer, Section, Icons
│   ├── hooks/                     # useTheme (light/dark), useReveal (scroll fade-in)
│   ├── lib/utils.ts               # formatting and base-path helpers
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css                  # Tailwind and design tokens
├── index.html                     # SEO metadata; theme set before first paint
└── vite.config.ts                 # base path and 404.html copy
```

## Accessibility and performance

- Semantic landmarks, a skip-to-content link, labelled icon buttons, and visible focus rings
- Project cards are real `<button>`s with `aria-expanded` and `aria-controls`; collapsed panels are `inert`, so keyboard focus skips them
- All motion respects `prefers-reduced-motion`
- The site is white by default; a visitor's dark-mode choice is remembered and applied before first paint (no flash)
- About 83 KB of gzipped JavaScript, one CSS file, and self-hosted variable fonts that load only the character subsets a page uses
