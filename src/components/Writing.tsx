import { articles } from '../data/articles'
import { navigate } from '../lib/router'

function formatDate(value: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${value}T00:00:00Z`))
}

export function Writing() {
  return (
    <section className="section" id="writing">
      <div className="section-head">
        <h2>Writing</h2>
        <p className="meta">Notes</p>
      </div>
      <ul className="writing-list">
        {articles.map((article) => {
          const internal = article.kind === 'article'
          const href = internal ? `/notes/${article.slug}` : (article.href ?? '#')
          return (
            <li key={article.slug} className="writing-item">
              <div className="writing-meta">
                <time dateTime={article.date}>{formatDate(article.date)}</time>
                <span>{article.kind}</span>
              </div>
              <h3>
                {internal ? (
                  <a
                    href={href}
                    onClick={(event) => {
                      event.preventDefault()
                      navigate(href)
                    }}
                  >
                    {article.title}
                  </a>
                ) : (
                  <a href={href} rel="noreferrer" target="_blank">
                    {article.title}
                  </a>
                )}
              </h3>
              <p>{article.summary}</p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
