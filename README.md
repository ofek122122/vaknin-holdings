# Vaknin Holdings — website

React + TypeScript + Vite + Tailwind CSS v4. Deployed on Vercel: every push to `main` goes live automatically.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
```

- **All text** is in `src/content.ts`.
- **Images**: PNG originals live in `images-src/`. Every `dev`/`build` turns them into optimized WebP in `public/images/`. To change a photo, replace its PNG (same name).
- **Contact form**: set `form.endpoint` in `src/content.ts` (e.g. a Formspree / Web3Forms URL) so submissions reach an inbox.
