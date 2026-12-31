import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Base path for GitHub Pages.
 *
 * - User/organisation site (repo named `<username>.github.io`) → served from `/`
 * - Project site (any other repo name)                          → served from `/<repo>/`
 *
 * The GitHub Actions workflow sets BASE_PATH automatically, so you normally
 * never need to touch this. Locally it defaults to `/`.
 */
const base = process.env.BASE_PATH ?? '/'

/** Copy index.html → 404.html so unknown URLs on GitHub Pages still load the app. */
function githubPages404(): Plugin {
  return {
    name: 'github-pages-404',
    apply: 'build',
    closeBundle() {
      const index = resolve(__dirname, 'dist/index.html')
      if (existsSync(index)) copyFileSync(index, resolve(__dirname, 'dist/404.html'))
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), githubPages404()],
  build: {
    target: 'es2022',
    cssCodeSplit: false,
  },
})
