# Hidden Ones

A fan site for the Assassin's Creed series: games, assassins and news. React 19, React Router 7 and Vite.

## Run it

```bash
npm install
cp .env.example .env   # then fill in your own API keys
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | start the dev server |
| `npm run build` | production build into `dist/` |
| `npm run preview` | serve the production build |
| `npm run lint` | run ESLint |
| `npm run news` | refresh the news feed |
| `npm run details` | re-index biographies after editing the data |

News comes from gaming site RSS feeds and needs no key. `scripts/fetch-news.mjs` writes them to `public/news.json` before `dev` and `build`, so a deployed site shows the news as of its last build.

## Environment

- `VITE_RAWG_API_KEY`: game ratings from [RAWG](https://rawg.io/apidocs)

Vite exposes these to the browser, so treat them as public and use restricted keys.

## Deploy

`.github/workflows/deploy.yml` publishes to GitHub Pages on every push to `main` and every six hours, which refreshes the news. In the repository settings set **Pages > Source** to **GitHub Actions**, and add `VITE_RAWG_API_KEY` as an Actions secret for game ratings.

## Structure

```
src/
  app/          router setup (createBrowserRouter) and the lazy route table
  pages/        one small component per route, loaded on demand
  components/   shared UI (Navbar, Footer, PageLayout, PosterCard, Lightbox, ...)
  features/     games, assassins, home, news: components, styles and data
  hooks/        shared hooks
  services/     API clients
  styles/       design tokens and base styles
  assets/       images and video
```

## Adding content

- **A game:** add `src/features/games/data/<camelCaseSlug>.js` (copy an existing one), then add it to `data/index.js`. The page and route appear automatically at `/acgames/<slug>`.
- **An assassin:** same, in `src/features/assassins/data/`. Set `hasDetail: false` for a card without a story page.
- Text content uses blocks (`heading`, `paragraph`, `break`, `list`); see `src/components/ContentBlocks/ContentBlocks.jsx`.

## Styling

- `src/styles/tokens.css` holds the design tokens as CSS custom properties: colours, type scale (`--step-*`), spacing, radii, shadows and layout sizes. `src/styles/base.css` has the reset, focus ring and reduced-motion rules. Both are imported by `src/styles/global.css`, the only global stylesheet.
- Every component has a sibling `PascalCase.module.css` (CSS Modules), so class names are local. Use tokens instead of hard-coded values.
- `--color-accent` is for fills and borders; accent-coloured text uses `--color-accent-text` to keep 4.5:1 contrast.
- Routes are lazy-loaded in `src/app/routes.jsx`; a progress bar shows while a route chunk loads.
