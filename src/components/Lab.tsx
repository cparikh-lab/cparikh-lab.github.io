import { projects } from '../data/projects'
import { navigate } from '../lib/router'

export function Lab() {
  return (
    <section className="section" id="lab">
      <div className="section-head">
        <h2>Lab</h2>
        <p className="meta">Experiments</p>
      </div>
      <ul className="lab-list">
        {projects.map((project) => (
          <li key={project.id} className="lab-item">
            <div className="lab-meta">
              <span className="lab-id">{project.id}</span>
              <span className="lab-tags">{project.tags.join(' · ')}</span>
            </div>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            {project.metrics && project.metrics.length > 0 ? (
              <div className="lab-block">
                <p className="kicker">Metrics</p>
                <dl className="lab-facts">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="lab-fact">
                      <dt>{metric.label}</dt>
                      <dd>{metric.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
            {project.finding ? (
              <div className="lab-block">
                <p className="kicker">Finding</p>
                <p>{project.finding}</p>
              </div>
            ) : null}
            {project.traps && project.traps.length > 0 ? (
              <div className="lab-block">
                <p className="kicker">Traps</p>
                <dl className="lab-facts">
                  {project.traps.map((trap) => (
                    <div key={trap.command} className="lab-fact">
                      <dt>
                        <code>{trap.command}</code>
                      </dt>
                      <dd>{trap.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
            <ul className="link-row">
              {project.links.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a href={link.href} rel="noreferrer" target="_blank">
                      {link.label}
                    </a>
                  ) : (
                    <a
                      href={link.href}
                      onClick={(event) => {
                        event.preventDefault()
                        navigate(link.href)
                      }}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
