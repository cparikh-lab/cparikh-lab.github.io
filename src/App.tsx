import { lazy, Suspense, useEffect, useState } from 'react'
import { AgentView } from './components/AgentView'
import { ArticlePage } from './components/ArticlePage'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Identity } from './components/Identity'
import { Lab } from './components/Lab'
import { Writing } from './components/Writing'

const HeroField = lazy(() =>
  import('./components/HeroField').then((module) => ({ default: module.HeroField })),
)
import { getArticle } from './data/articles'
import { site } from './data/site'
import { parsePath, navigate } from './lib/router'
import {
  applyTheme,
  getPreferredTheme,
  getStoredTheme,
  persistTheme,
  type Theme,
} from './lib/theme'

function currentRoute() {
  return parsePath(window.location.pathname)
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() =>
    typeof window === 'undefined' ? 'light' : getPreferredTheme(),
  )
  const [agentView, setAgentView] = useState(false)
  const [route, setRoute] = useState(currentRoute)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      if (!getStoredTheme()) {
        setTheme(media.matches ? 'dark' : 'light')
      }
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const onPop = () => setRoute(currentRoute())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    if (agentView) {
      document.title = `${site.name} · Agent View`
      return
    }
    if (route.name === 'article') {
      const article = getArticle(route.slug)
      document.title = article ? `${article.title} · ${site.name}` : site.name
      return
    }
    document.title = site.name
  }, [agentView, route])

  const goHome = () => {
    setAgentView(false)
    navigate('/')
    window.scrollTo(0, 0)
  }

  return (
    <div className="page">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header
        theme={theme}
        agentView={agentView}
        onToggleTheme={() => {
          const next = theme === 'dark' ? 'light' : 'dark'
          persistTheme(next)
          setTheme(next)
        }}
        onToggleAgent={() => setAgentView((value) => !value)}
        onHome={goHome}
      />
      <div className="hero-wrap">
        <Suspense fallback={null}>
          <HeroField theme={theme} />
        </Suspense>
      </div>
      <main id="main" className="main">
        {agentView ? (
          <AgentView />
        ) : route.name === 'article' ? (
          <ArticlePage slug={route.slug} />
        ) : route.name === 'missing' ? (
          <section className="article">
            <p className="kicker">404</p>
            <h1>Page not found</h1>
            <p>
              <a
                href="/"
                onClick={(event) => {
                  event.preventDefault()
                  goHome()
                }}
              >
                Back to lab
              </a>
            </p>
          </section>
        ) : (
          <>
            <Identity />
            <Lab />
            <Writing />
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}
