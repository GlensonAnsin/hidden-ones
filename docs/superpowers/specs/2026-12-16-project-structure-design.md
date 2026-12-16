# Project Structure Redesign

Date: 2026-12-16
Status: Draft, awaiting review

## Goal

Restructure `src/` into a feature-based layout that follows current React and Vite practice, and remove the duplication in the content pages. Rendered output, content and URLs stay the same.

## Current problems

- 16 game pages (`AcGames/GameDetails`) and 24 assassin pages (`Assassins/AssassinDetails`) are near-identical copies of one layout. All game pages share the same nine sections and the Release Date / Platform / Size fields. All assassin pages share one Biography section and the Born / Died / Affiliation / Rank fields.
- `main.jsx` has 49 imports and 45 hand-written routes, and eagerly loads every page and image.
- A RAWG API key is hardcoded in the game pages and is in git history.
- Game pages write ratings with `document.getElementById(...).innerHTML = ...` instead of React state.
- `Hero.jsx` repeats the same `<li>` ten times. `App.jsx` holds hero data inline.
- File names such as `Ac1`, `AcBH` are cryptic. `index.html` links a font-awesome stylesheet at a placeholder path that 404s.
- `npm run lint` reports 865 errors, mostly unescaped apostrophes in JSX text.

## Target structure

```
src/
  main.jsx                  mount only
  app/
    App.jsx                 root component, wraps the router
    routes.jsx              route table (exported for tests/snapshots)
    router.jsx              createBrowserRouter(routes)
  pages/                    thin route components
    HomePage.jsx  GamesPage.jsx  GameDetailPage.jsx
    AssassinsPage.jsx  AssassinDetailPage.jsx  NewsPage.jsx  ContactPage.jsx
  features/
    home/                   Hero, HeroBackground, hero quotes data
    games/                  GameCard, GameDetail, data/*.js, useGameRatings
    assassins/              AssassinCard, AssassinDetail, data/*.js
    news/  contact/
  components/               Navbar, Footer, ScrollToTop, ImageViewer (was ShowImg), BackButton
  services/rawg.js          only module that calls the RAWG API
  styles/                   global.css and variables; component CSS sits next to its component
  assets/                   images grouped per game and per assassin, as now
```

Naming: components are `PascalCase.jsx`; hooks, data and services are `camelCase.js`. Route URLs are unchanged. `Ac1`-style names become readable slugs.

## Data and templates

- Each game and each assassin is one JS module exporting a single object. JS is used instead of JSON so images can be imported and still processed by Vite.
- Paragraphs and list items are arrays of strings. Items with a bold lead-in are `{ title, text }`.
- `GameDetail` renders the nine game sections. `AssassinDetail` renders the info fields and Biography.
- `GamesPage` and `AssassinsPage` build their card grids from the data lists. `Hero` renders its dots from the quotes array.
- `routes.jsx` defines `/acgames/:slug` and `/assassins/:slug`. The detail pages look the entry up by slug in the data lists, and unknown slugs render a `NotFoundPage`. Existing URLs are unchanged.
- Pages are imported eagerly, not lazy-loaded. The component CSS files use global class names, and `AcGames.css` and `Assassins.css` both define `.image-container`, `.poster`, `.hover-content` and `.header-container` rules. Today `Assassins.css` always loads last and wins. Lazy loading would make the winner depend on which page was visited first, so it needs CSS Modules first and is a follow-up. The import order (`AcGames` before `Assassins`) must be kept.
- Shared layout is a `PageLayout` component (`ScrollToTop`, `Navbar`, children, optional `Footer`) that reproduces the current DOM exactly.

## Ratings and API key

- `services/rawg.js` performs the fetch. `useGameRatings(gameId)` returns `{ ratings, loading, error }`, and React renders the values.
- The key moves to `VITE_RAWG_API_KEY` in `.env`. A `.env.example` is committed and `.env` is gitignored.
- The key is already in git history and any key in a client-side Vite app is visible in the browser. The old key should be regenerated on rawg.io. This is flagged to the owner at the end, not automated.
- The one game page without an API call (Shadows) renders its Reviews section with empty values, as today.
- Ratings are matched by each rating's `title` (`exceptional`, `recommended`, `meh`, `skip`), not by array position. The old pages indexed by position and the order differs per game, so each page had its own hand-written mapping.
- `News` also has a hardcoded NewsAPI key. It moves to `VITE_NEWS_API_KEY` and `services/newsApi.js`, and that key should be regenerated too.
- Ratings and news values come from live APIs and are not part of the snapshot check.

## Small fixes made along the way

Add missing `alt` text, remove the broken font-awesome link in `index.html`, remove unused imports, fix the remaining lint errors, and keep the ESLint 9 flat config.

## Migration and verification

1. Capture a baseline first: server-render every route (45 URLs) of the current app to static HTML with `react-router`'s static handler and `react-dom/server`, driven by Vite's `ssrLoadModule`. This is stricter than a text diff because it covers class names and element structure. The tooling lives in an untracked `.snapshot/` folder and is not committed.
2. Convert content with a throwaway Node script that reads the old page files and writes the data files. Nothing is retyped by hand, and the script is not committed.
3. Build the shared components, templates, hook, service and data-driven router. Use `git mv` where a file only moves.
4. Render the same routes in the new app and diff the HTML against the baseline. The target is zero difference until the final polish step, which may change only `alt` attributes. Spot-check layout, the image viewer, ratings and back buttons in the browser, since CSS and runtime behavior are not covered by the snapshot.
5. Gates: `npm run build` passes, `npm run lint` is clean or near clean, and old URLs still work.
6. Work on branch `refactor/project-structure`, one commit per step. The dependency upgrade and the `AcLib` rename are committed first as their own commit.

## Out of scope

TypeScript, automated tests beyond the HTML snapshot check, a CSS rewrite or CSS Modules (styles move but keep their rules and global class names), route-level lazy loading (needs CSS Modules first), and any change to visual design or content.

## Risks

- The old pages have inconsistent markup, such as `<br />` placement. The shared template normalizes it, so spacing may shift slightly on some pages.
- Images and layout are verified by spot-check screenshots, not automatically.
