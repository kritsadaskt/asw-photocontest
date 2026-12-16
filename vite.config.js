import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { readdirSync, readFileSync, mkdirSync, copyFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// The site is served at https://assetwise.co.th/photocontest/ (Cloudflare route -> this build).
// Build output goes to site/photocontest/ so the folder layout matches the public URL exactly
// and no path rewriting is needed anywhere. Vercel publishes the `site/` folder (see vercel.json).
const SITE_DIR = 'site'
const OUT_DIR = join(SITE_DIR, 'photocontest')

function siteExtras() {
  return {
    name: 'site-extras',
    closeBundle() {
      const dir = 'src/years'
      // Published years (published: true) get a real <year>/index.html (copy of the SPA entry),
      // so the server needs no rewrite rules and /photocontest/<year>/ works on its own.
      const years = readdirSync(dir)
        .filter((f) => /^\d{4}\.js$/.test(f))
        .filter((f) => /^\s*published:\s*true,/m.test(readFileSync(join(dir, f), 'utf8')))
        .map((f) => f.slice(0, 4))
      for (const y of years) {
        mkdirSync(join(OUT_DIR, y), { recursive: true })
        copyFileSync(join(OUT_DIR, 'index.html'), join(OUT_DIR, y, 'index.html'))
      }

      // years.json: read at runtime by the footer of the frozen React years (2023-2025)
      // so they list every year without being rebuilt. Newest year lives at /photocontest/.
      const frozen = (readFileSync(join(dir, 'index.js'), 'utf8').match(/frozenYears\s*=\s*\[([^\]]*)\]/)?.[1] ?? '')
        .split(',').map((s) => s.trim()).filter(Boolean)
      const all = [...new Set([...frozen, ...years])].map(Number).sort((a, b) => a - b)
      const latest = all[all.length - 1]
      const list = all.map((year) => ({ year, href: year === latest ? '/photocontest/' : `/photocontest/${year}/` }))
      writeFileSync(join(OUT_DIR, 'years.json'), JSON.stringify(list, null, 2) + '\n')

    },
  }
}

export default defineConfig({
  base: '/photocontest/',
  plugins: [vue(), siteExtras()],
  css: { preprocessorOptions: { scss: { api: 'modern-compiler' } } },
  build: { outDir: OUT_DIR, emptyOutDir: true },
})
