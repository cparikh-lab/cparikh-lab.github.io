import { site } from '../data/site'

export function Footer() {
  return (
    <footer className="site-footer">
      <p>
        {site.handle} · <a href="/llms.txt">llms.txt</a>
      </p>
      <p className="footer-note">{site.disclaimer}</p>
    </footer>
  )
}
