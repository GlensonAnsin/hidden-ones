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

## Environment

- `VITE_RAWG_API_KEY`: game ratings from [RAWG](https://rawg.io/apidocs)
- `VITE_NEWS_API_KEY`: articles from [NewsAPI](https://newsapi.org)
- `VITE_CONTACT_EMAIL`: optional, email address shown on the Contact page
- `VITE_CONTACT_GITHUB`: optional, GitHub username or profile URL shown on the Contact page

Vite exposes these to the browser, so treat them as public and use restricted keys.

## Structure

```
src/
  app/          router setup and the route table
  pages/        one small component per route
  components/   shared UI (Navbar, Footer, PageLayout, ImageViewer, ...)
  features/     games, assassins, home, news: components, styles and data
  services/     API clients
  styles/       global CSS
  assets/       images and video
```

## Adding content

- **A game:** add `src/features/games/data/<camelCaseSlug>.js` (copy an existing one), then add it to `data/index.js`. The page and route appear automatically at `/acgames/<slug>`.
- **An assassin:** same, in `src/features/assassins/data/`. Set `hasDetail: false` for a card without a story page.
- Text content uses blocks (`heading`, `paragraph`, `break`, `list`); see `src/components/ContentBlocks/ContentBlocks.jsx`.

## CSS note

Component CSS files use global class names, and `games.css` and `assassins.css` share selectors, so pages are imported eagerly and the import order in `src/app/routes.jsx` matters. Moving to CSS Modules would allow route-level lazy loading.
