# Kushal Pariyar – Portfolio (Next.js)

## Run locally
```
npm install
npm run dev      # http://localhost:3000
```

## Edit your content
Almost everything you will change lives in `data/content.js`:
projects, jobs, education, award, skills and contact links.

- Add a project: copy one object in `projects`, put its screenshot in `public/images/`.
- Mulya live link: set `link` in the Mulya project (currently `null`).
- Colours and layout: `app/globals.css` (colour tokens are at the top, with a dark-mode block).
- Page structure: `app/page.js`. Search/social tags: `app/layout.js`.

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. In Vercel: Add New → Project → import the repo (framework: Next.js, no settings to change).
3. In Settings → Domains, add `pariyarkushal.com.np` (remove it from the old project first).
