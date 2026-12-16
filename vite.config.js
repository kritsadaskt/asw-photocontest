import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { readdirSync, readFileSync, mkdirSync, copyFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// App is served from https://assetwise.co.th/photocontest/
// Each published year gets a real dist/<year>/index.html (copy of the SPA entry),
// so the server needs no rewrite rules and /photocontest/<year>/ also works when
// a folder of that name already exists on the server.
function yearEntryPages() {
  return {
    name: 'year-entry-pages',
    closeBundle() {
      const dir = 'src/years'
      const years = readdirSync(dir)
        .filter((f) => /^\d{4}\.js$/.test(f))
        .filter((f) => /^\s*published:\s*true,/m.test(readFileSync(join(dir, f), 'utf8')))
        .map((f) => f.slice(0, 4))
      for (const y of years) {
        mkdirSync(join('dist', y), { recursive: true })
        copyFileSync('dist/index.html', join('dist', y, 'index.html'))
      }

      // years.json: read at runtime by the footer of the frozen React years (2023-2025)
      // so they list every year without being rebuilt. Newest year lives at /photocontest/.
      const frozen = (readFileSync(join(dir, 'index.js'), 'utf8').match(/frozenYears\s*=\s*\[([^\]]*)\]/)?.[1] ?? '')
        .split(',').map((s) => s.trim()).filter(Boolean)
      const all = [...new Set([...frozen, ...years])].map(Number).sort((a, b) => a - b)
      const latest = all[all.length - 1]
      const list = all.map((year) => ({ year, href: year === latest ? '/photocontest/' : `/photocontest/${year}/` }))
      writeFileSync('dist/years.json', JSON.stringify(list, null, 2) + '\n')
    },
  }
}

export default defineConfig({
  base: '/photocontest/',
  plugins: [vue(), yearEntryPages()],
  css: { preprocessorOptions: { scss: { api: 'modern-compiler' } } },
  build: { outDir: 'dist' },
})
