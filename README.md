# ASSETWISE Photo Contest (Vue 3 + Vite)

One app for every contest year from 2026 on. Years 2023–2025 are frozen React builds that live on the
server in `/photocontest/2023/`, `/2024/`, `/2025/` and are not part of this app (they are only linked from the footer).
The previous React source is kept in git branches `2023` … `2026` (and tag `react-final` on `main`).

## Commands
```bash
npm install
npm run dev      # http://localhost:5173/photocontest/
npm run build    # output in dist/
```

## Adding a new year (e.g. 2027)
1. Copy the shape of `src/years/2026.js` into `src/years/2027.js` (a template is already there).
2. Add `2027.awards.json` and `2027.juries.json` next to it and import them in `2027.js`.
3. Put thumbnails in `public/thumbs/2027/<contest>/thumbnails/` (full-size images go to the S3 bucket, see `imageBase`).
   Each contest in `awards.json` has `path` (e.g. `thumbs/2027/happyscape`) and `s3path`.
4. Set `published: true` in `2027.js` and add the import in `src/years/index.js`.
   - `/photocontest/` then shows the newest published year, `/photocontest/2027/` shows that year.
   - The footer "การประกวดปีที่ผ่านมา" list is generated automatically for every page.
5. Update the fallback `<title>` / `og:*` in `index.html` to the latest year (for crawlers that do not run JS).

## Deploy
`npm run build`, then upload the **contents of `dist/`** into `public_html/photocontest/` on the server.
- Use **merge/overwrite**, never "replace folder": the server also holds images that are not in the build
  (`2023/*/awards`, `2023/*/participant`, `2025/digital-cam`, `2025/smartphone`, `2024-digital-camera`, `2024-smartphone-tablet`).
- Do not touch the folders `2023`, `2024`, `2025` (frozen builds).
- Every published year gets its own `dist/<year>/index.html`, so no `.htaccess` rewrite is needed.
- Old React leftovers at the root (`static/`) can be deleted after the new version is verified.
- Clear Cloudflare / WP Rocket cache afterwards.
