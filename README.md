# Portfolio
Run: `npm install`, then `npm run dev`.

- Add a project: copy a file in `src/content/projects/`. Delete the file to remove it.
- Pictures: put them in `public/` and list them: `images: [/yyc-1.webp, /yyc-2.webp]`
- Links, form key, skills: `src/site.js`
- Text and photo placeholders: `src/pages/index.astro` (and `src/scripts/main.js` for the drawings)

Deploy free: push to GitHub, then in Cloudflare go to Workers & Pages, import the repository,
set build command `npm run build` and deploy command `npx wrangler deploy`.
