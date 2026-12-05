import { isRouteErrorResponse, Link, useRouteError } from 'react-router-dom'
import NotFound from './NotFound'

/** Shown when a route fails to load (e.g. a lazy chunk after a redeploy) or throws. */
export default function RouteError() {
  const error = useRouteError()
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFound />
  return (
    <main className="mx-auto grid min-h-svh max-w-xl content-center gap-6 px-6">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="display display-md">This page failed to load.</h1>
      <p className="text-fg-2">It may have been updated since you opened it. Reloading usually fixes it.</p>
      <div className="flex gap-3">
        <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
          Reload
        </button>
        <Link to="/" className="btn btn-ghost">
          Home
        </Link>
      </div>
    </main>
  )
}
