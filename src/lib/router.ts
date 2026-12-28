export type Route =
  | { name: 'home' }
  | { name: 'article'; slug: string }
  | { name: 'missing' }

export function parsePath(pathname: string): Route {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return { name: 'home' }
  const match = path.match(/^\/notes\/([a-z0-9-]+)$/)
  if (match) return { name: 'article', slug: match[1] }
  return { name: 'missing' }
}

export function navigate(to: string): void {
  if (to === window.location.pathname) return
  window.history.pushState(null, '', to)
  window.dispatchEvent(new PopStateEvent('popstate'))
}
