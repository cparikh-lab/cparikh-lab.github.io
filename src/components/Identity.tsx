import { site } from '../data/site'

export function Identity() {
  return (
    <section className="identity">
      <p className="kicker">Personal engineering lab</p>
      <h1>{site.name}</h1>
      <p className="bio">{site.intro}</p>
      <div className="background-block">
        <p className="kicker">Background</p>
        <ul className="background">
          {site.background.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <ul className="socials">
        {site.links.map((link) => (
          <li key={link.href}>
            <a href={link.href} rel="noreferrer" target="_blank">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
