import { getArticle } from '../data/articles'
import { renderMarkdown } from '../lib/markdown'
import { navigate } from '../lib/router'

type ArticlePageProps = {
  slug: string
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${value}T00:00:00Z`))
}

export function ArticlePage({ slug }: ArticlePageProps) {
  const article = getArticle(slug)

  if (!article || article.kind !== 'article' || !article.body) {
    return (
      <section className="article">
        <p className="kicker">Missing</p>
        <h1>Note not found</h1>
        <p>
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault()
              navigate('/')
            }}
          >
            Back to lab
          </a>
        </p>
      </section>
    )
  }

  return (
    <article className="article">
      <p className="kicker">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault()
            navigate('/')
          }}
        >
          Lab
        </a>
        <span> / Writing</span>
      </p>
      <h1>{article.title}</h1>
      <p className="article-date">
        <time dateTime={article.date}>{formatDate(article.date)}</time>
      </p>
      {article.callout ? (
        <div className="callout">
          {article.callout.map((link) => (
            <a key={link.href} href={link.href} rel="noreferrer" target="_blank">
              {link.label}
            </a>
          ))}
        </div>
      ) : null}
      <div
        className="article-body"
        dangerouslySetInnerHTML={{ __html: renderMarkdown(article.body) }}
      />
    </article>
  )
}
