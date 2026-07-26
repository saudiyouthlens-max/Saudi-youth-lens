# Saudi Youth Lens | عدسة الشباب السعودي

Bilingual (Arabic/English) youth health & radiology platform. Single-page
React app built with Vite.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview   # test the production build locally
```

## Deploying

- **GitHub Pages**: uncomment and set `base` in `vite.config.js` to
  `/<your-repo-name>/`, then build and push the `dist/` folder (or use a
  GitHub Action with `peaceiris/actions-gh-pages`).
- **Vercel/Netlify**: no config needed — both auto-detect Vite. Build
  command `npm run build`, output directory `dist`.

## What's real vs. placeholder — read before you launch

This was built in phases as a design/content mockup. Before treating it as
production-ready, know what's still a stand-in:

- **Images**: every photo/cover slot (articles, stories, magazine covers,
  team profiles) is a CSS gradient placeholder with a descriptive
  `aria-label`, not a real photo. Swap these for real assets — the
  `role="img"` + `aria-label` pattern should carry over to whatever you
  replace them with (or become a real `<img alt="...">`).
- **Contact form & newsletter**: both have real client-side validation and
  proper loading/success UI states, but neither is wired to a backend.
  Look for the `setTimeout` blocks in `src/App.jsx` (search `NOTE: no
  backend is connected yet`) — that's exactly where to plug in a real
  endpoint (a serverless function, Formspree, etc.).
- **Content**: all articles, stories, opportunities, and magazine issues
  are sample data living in arrays at the top of `src/App.jsx`
  (`articles`, `stories`, `opportunities`, `magazineEditions`,
  `teamMembers`). There's no CMS — editing content means editing this
  file directly, which won't scale past a small volume of posts.
- **Routing**: this is one scrolling page with in-page anchors
  (`#articles`, `#stories`, etc.), not separate routed pages. The
  original spec's SEO note about `/en/articles` vs `/ar/articles` URLs
  would require a real router (e.g. React Router) and a decision about
  URL-based vs. state-based language switching — that's a bigger
  architectural change, not a tweak.
- **Single `<title>`/meta description**: since it's one page, there's
  only one `<title>` and meta description (in `index.html`), not
  per-section ones. If you add real routing, each route should get its
  own.
- **Contrast/WCAG**: the palette was designed to pass AA contrast, but
  hasn't been run through an automated checker (e.g. WebAIM, axe
  DevTools). Worth doing once before launch.

## Structure

```
index.html          — entry HTML, page title/meta description
src/main.jsx         — React root
src/App.jsx          — the entire site (translations, data, components, layout)
```

Everything — nav, hero, articles, stories, opportunities, magazine, about,
contact, footer — lives in `App.jsx` as one component tree. It's organized
top-to-bottom as: translations object → sample datasets → reusable card
components (`ArticleCard`, `StoryCard`, `EventCard`, `MagazineEdition`,
`AuthorProfile`) → the main `SaudiYouthLens` component that assembles the
page.
