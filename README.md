# Vansh Tandel, Portfolio

A dark, editorial single-page portfolio with a case study for each main project.
React 19 + Vite, plain CSS, no UI framework.

```bash
cd frontend
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
```

## Editing

- **Chiku (the chat assistant):** answers come from `frontend/src/data/portfolio.js`; the matching rules are in `frontend/src/lib/chiku.js`. No API or key. Run `npm test` after changing the rules.

- **Text, projects and links:** `frontend/src/data/portfolio.js`. Each entry in `projects` gets its own page at `/work/<slug>`.
- **Portrait and screenshots:** `frontend/public/images/`
- **Résumé:** replace `frontend/public/resume.pdf`
- **Colours and type:** the variables at the top of `frontend/src/index.css`

`frontend/vercel.json` sends every path to `index.html` so case-study links work when opened directly.
