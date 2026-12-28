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
