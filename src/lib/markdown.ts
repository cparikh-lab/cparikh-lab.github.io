import { articles } from '../data/articles'
import { projects, type Project } from '../data/projects'
import { site } from '../data/site'

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function inlineMarkdown(value: string): string {
  return escapeHtml(value)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^)]+|\/[^)]+)\)/g,
      '<a href="$2">$1</a>',
    )
}

export function renderMarkdown(source: string): string {
  const lines = source.replaceAll('\r\n', '\n').split('\n')
  const html: string[] = []
  let list: string[] = []

  const flushList = () => {
    if (list.length === 0) return
    html.push(`<ul>${list.map((item) => `<li>${item}</li>`).join('')}</ul>`)
    list = []
  }

  for (const raw of lines) {
    const line = raw.trimEnd()
    if (line.startsWith('- ')) {
      list.push(inlineMarkdown(line.slice(2)))
      continue
    }
    flushList()
    if (line.startsWith('## ')) {
      html.push(`<h2>${inlineMarkdown(line.slice(3))}</h2>`)
    } else if (line.trim() === '') {
      continue
    } else {
      html.push(`<p>${inlineMarkdown(line)}</p>`)
    }
  }
  flushList()
  return html.join('\n')
}

function projectMarkdown(project: Project): string {
  const links = project.links
    .map((link) => `  - ${link.label}: ${absoluteHref(link.href)}`)
    .join('\n')

  const sections = [
    `### ${project.id}: ${project.title}`,
    project.summary,
    `Tags: ${project.tags.join(', ')}`,
  ]

  if (project.metrics && project.metrics.length > 0) {
    sections.push(
      [
        'Metrics:',
        ...project.metrics.map((metric) => `- ${metric.label}: ${metric.value}`),
      ].join('\n'),
    )
  }

  if (project.finding) {
    sections.push(`Finding: ${project.finding}`)
  }

  if (project.traps && project.traps.length > 0) {
    sections.push(
      [
        'Traps:',
        ...project.traps.map((trap) => `- ${trap.command}: ${trap.detail}`),
      ].join('\n'),
    )
  }

  sections.push(links)
  return sections.join('\n\n')
}

export function siteMarkdown(): string {
  const lab = projects.map(projectMarkdown).join('\n\n')

  const writing = articles
    .map((article) => {
      const url =
        article.kind === 'article'
          ? `${site.url}/notes/${article.slug}`
          : (article.href ?? `${site.url}/notes/${article.slug}`)
      const body = article.body ? `\n\n${article.body}` : ''
      return `### ${article.title}\n\n- Date: ${article.date}\n- Kind: ${article.kind}\n- URL: ${url}\n\n${article.summary}${body}`
    })
    .join('\n\n')

  const links = site.links.map((link) => `- ${link.label}: ${link.href}`).join('\n')
  const background = site.background.map((item) => `- ${item}`).join('\n')

  return `# ${site.name}

> ${site.intro}

Handle: \`${site.handle}\`
Site: ${site.url}

## Background

${background}

${site.disclaimer}

## Links

${links}

## Lab

${lab}

## Writing

${writing}
`
}

function absoluteHref(href: string): string {
  return href.startsWith('/') ? `${site.url}${href}` : href
}
