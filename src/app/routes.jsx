import { RootLayout, ProgressBar } from '../components/RouteProgress/RouteProgress'
import ErrorPage from '../pages/ErrorPage'
import NotFoundPage from '../pages/NotFoundPage'

const page = (load) => () => load().then((m) => ({ Component: m.default }))

export const routes = [
  {
    element: <RootLayout />,
    HydrateFallback: ProgressBar,
    errorElement: <ErrorPage />,
    children: [
      { path: '/', lazy: page(() => import('../pages/HomePage')) },
      { path: '/acgames', lazy: page(() => import('../pages/GamesPage')) },
      { path: '/assassins', lazy: page(() => import('../pages/AssassinsPage')) },
      { path: '/news', lazy: page(() => import('../pages/NewsPage')) },
      { path: '/contactdev', lazy: page(() => import('../pages/ContactPage')) },
      { path: '/acgames/:slug', lazy: page(() => import('../pages/GameDetailPage')) },
      { path: '/assassins/:slug', lazy: page(() => import('../pages/AssassinDetailPage')) },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
