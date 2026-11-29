import { about } from '../data.js';
import SectionHead from './SectionHead.jsx';
import { ArrowRight } from './Icons.jsx';

export default function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <SectionHead kicker={about.kicker} title={about.title} />
        <div className="about">
          <div className="about-main reveal">
            <p className="about-lede">{about.lede}</p>
            <p className="about-body">{about.body}</p>
            <blockquote className="about-highlight">{about.highlight}</blockquote>
            <p className="about-closing">{about.closing}</p>
          </div>

          <aside className="about-card reveal">
            <div className="about-card-head">
              <span className="mono">At a glance</span>
              <span className="live" aria-hidden="true" />
            </div>
            <dl className="about-facts">
              {about.facts.map((row) => (
                <div key={row.term}>
                  <dt className="mono">{row.term}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            <a className="about-cta link" href="#work">
              View my work <ArrowRight />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
