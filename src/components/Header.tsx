import { site } from '../data/site'
import type { Theme } from '../lib/theme'

type HeaderProps = {
  theme: Theme
  agentView: boolean
  onToggleTheme: () => void
  onToggleAgent: () => void
  onHome: () => void
}

export function Header({
  theme,
  agentView,
  onToggleTheme,
  onToggleAgent,
  onHome,
}: HeaderProps) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button type="button" className="brand" onClick={onHome}>
          <span className="brand-name">{site.name}</span>
          <span className="brand-handle">{site.handle}</span>
        </button>
        <div className="header-actions">
          <div className="view-toggle" role="group" aria-label="View mode">
            <button
              type="button"
              className={!agentView ? 'is-active' : undefined}
              aria-pressed={!agentView}
              onClick={() => {
                if (agentView) onToggleAgent()
              }}
            >
              Human
            </button>
            <button
              type="button"
              className={agentView ? 'is-active' : undefined}
              aria-pressed={agentView}
              onClick={() => {
                if (!agentView) onToggleAgent()
              }}
            >
              Agent View
            </button>
          </div>
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>
    </header>
  )
}
