import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { readdirSync, readFileSync, mkdirSync, copyFileSync } from 'node:fs'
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
    },
  }
}

export default defineConfig({
  base: '/photocontest/',
  plugins: [vue(), yearEntryPages()],
  css: { preprocessorOptions: { scss: { api: 'modern-compiler' } } },
  build: { outDir: 'dist' },
})
