import { RootLayout, ProgressBar } from '../components/RouteProgress/RouteProgress'
import ErrorPage from '../pages/ErrorPage'
import NotFoundPage from '../pages/NotFoundPage'

const page = (load) => () => load().then((m) => ({ Component: m.default, loader: m.loader }))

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
      { path: '/acgames/:slug', lazy: page(() => import('../pages/GameDetailPage')) },
      { path: '/assassins/:slug', lazy: page(() => import('../pages/AssassinDetailPage')) },
      { path: '/templars', lazy: page(() => import('../pages/TemplarsPage')) },
      { path: '/templars/:slug', lazy: page(() => import('../pages/TemplarDetailPage')) },
      { path: '/timeline', lazy: page(() => import('../pages/TimelinePage')) },
      { path: '/compare', lazy: page(() => import('../pages/ComparePage')) },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
