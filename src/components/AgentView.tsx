import { useMemo, useState } from 'react'
import { siteMarkdown } from '../lib/markdown'

export function AgentView() {
  const markdown = useMemo(() => siteMarkdown(), [])
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(markdown)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="agent-view">
      <div className="section-head">
        <h2>Agent View</h2>
        <div className="agent-actions">
          <a href="/llms.txt">llms.txt</a>
          <button type="button" onClick={copy}>
            {copied ? 'Copied' : 'Copy Markdown'}
          </button>
        </div>
      </div>
      <pre className="agent-markdown">{markdown}</pre>
    </section>
  )
}
