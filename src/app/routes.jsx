import HomePage from '../pages/HomePage'
import GamesPage from '../pages/GamesPage'
import AssassinsPage from '../pages/AssassinsPage'
import NewsPage from '../pages/NewsPage'
import ContactPage from '../pages/ContactPage'
import GameDetailPage from '../pages/GameDetailPage'
import AssassinDetailPage from '../pages/AssassinDetailPage'
import NotFoundPage from '../pages/NotFoundPage'

// Import order matters: games.css has to load before assassins.css (shared selectors).
export const routes = [
  { path: '/', element: <HomePage /> },
  { path: '/acgames', element: <GamesPage /> },
  { path: '/assassins', element: <AssassinsPage /> },
  { path: '/news', element: <NewsPage /> },
  { path: '/contactdev', element: <ContactPage /> },
  { path: '/acgames/:slug', element: <GameDetailPage /> },
  { path: '/assassins/:slug', element: <AssassinDetailPage /> },
  { path: '*', element: <NotFoundPage /> },
]
