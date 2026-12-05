import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from './components/layout/RootLayout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import RouteError from './pages/RouteError'

/** Home is in the main bundle for a fast first paint; other pages load on demand. */
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteError />,
    // Shown for the instant a lazy page loads on first visit; keeps layout stable.
    hydrateFallbackElement: <div className="min-h-svh" />,
    children: [
      { index: true, element: <Home /> },
      { path: 'projects', lazy: async () => ({ Component: (await import('./pages/Projects')).default }) },
      { path: 'projects/:slug', lazy: async () => ({ Component: (await import('./pages/ProjectDetail')).default }) },
      { path: 'about', lazy: async () => ({ Component: (await import('./pages/About')).default }) },
      { path: 'contact', lazy: async () => ({ Component: (await import('./pages/Contact')).default }) },
      { path: '*', element: <NotFound /> },
    ],
  },
])
