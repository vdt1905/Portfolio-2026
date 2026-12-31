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

- **Text, projects and links:** `frontend/src/data/portfolio.js`. Each entry in `projects` gets its own page at `/work/<slug>`.
- **Portrait and screenshots:** `frontend/public/images/`
- **Résumé:** replace `frontend/public/resume.pdf`
- **Colours and type:** the variables at the top of `frontend/src/index.css`

`frontend/vercel.json` sends every path to `index.html` so case-study links work when opened directly.

## Chiku, the chat assistant

1. `src/lib/chiku.js` applies fixed rules first: no hiring predictions, private details or unrelated tasks.
2. `api/chat.js` (a Vercel function) asks Gemini, using only the content of `src/data/portfolio.js`.
3. If there is no key, the free quota is used up or Gemini is slow, Chiku uses its offline answers.

Set `GEMINI_API_KEY` in Vercel (Settings, Environment Variables) and redeploy. To use it locally, put
`GEMINI_API_KEY=...` in `frontend/.env.local`, which git ignores. Keep billing off in the key's Google project
and it can't cost anything. Run `npm test` after changing the rules.
