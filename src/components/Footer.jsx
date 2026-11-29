import { profile, nav, contact, footer } from '../data.js';
import { useLocalTime, useMagnetic } from '../hooks.js';
import { ArrowRight } from './Icons.jsx';

export default function Footer({ onOpenContact }) {
  const time = useLocalTime();
  const magnet = useMagnetic();
  const year = new Date().getFullYear();
  const ghost = profile.name.split(' ').pop().toUpperCase();
  const social = contact.links.filter((l) => l.href && l.href !== '#');
  const external = (href) => href.startsWith('http');

  return (
    <footer className="colophon">
      <span className="ghost-word" aria-hidden="true">
        {ghost}
      </span>
      <div className="wrap">
        {/* <div className="col-bar mono">
          <span>End matter · {footer.issue}</span>
          <span>
            {profile.year} · {profile.location}
          </span>
          <span>{profile.brandNote}</span>
        </div> */}

        <div className="col-grid">
          <div className="col-lead">
            <p className="mono">{footer.kicker}</p>
            <h2>
              {footer.heading.before}
              <em>{footer.heading.em}</em>
              {footer.heading.after}
            </h2>
            <p className="col-blurb">{footer.blurb}</p>
            <ul className="col-connect">
              {social.map((link) => (
                <li key={link.label}>
                  <a
                    className="link"
                    href={link.href}
                    {...(external(link.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="col-actions">
              <button className="btn primary" type="button" onClick={onOpenContact} {...magnet}>
                Start a conversation <ArrowRight />
              </button>
              <a className="col-top" href="#top" aria-label="Back to top" {...magnet}>
                <span aria-hidden="true">↑</span>
              </a>
            </div>
          </div>

          <nav className="col-index" aria-label="Footer sections">
            <p className="mono">Index</p>
            <ol>
              {nav.map((item, i) => (
                <li key={item.href}>
                  <a href={item.href}>
                    <span className="col-no mono">{String(i + 1).padStart(2, '0')}</span>
                    <span className="col-name">{item.label}</span>
                    <ArrowRight />
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <aside className="col-cover" aria-label="Colophon">
            <span className="reg tl" aria-hidden="true" />
            <span className="reg tr" aria-hidden="true" />
            <span className="reg bl" aria-hidden="true" />
            <span className="reg br" aria-hidden="true" />

            <div className="barcode" aria-hidden="true" />
            <p className="barcode-cap mono" aria-hidden="true">
              {footer.barcodeCaption}
            </p>

            <ul className="col-meta mono">
              {footer.meta.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="col-clock">
              <span className="live" aria-hidden="true" />
              <span className="mono">Madurai</span>
              <time aria-label={`Local time in Madurai: ${time}`}>{time}</time>
            </div>

            <span className="col-seal" aria-hidden="true">
              MA
            </span>
          </aside>
        </div>

        <div className="col-bottom mono">
          <span>
            © {year} {profile.name}
          </span>
          <span>{footer.colophon}</span>
          <a className="link" href="#top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
