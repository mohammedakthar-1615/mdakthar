import { useState } from 'react';
import { experience } from '../data.js';
import SectionHead from './SectionHead.jsx';
import { ArrowRight } from './Icons.jsx';

const pad = (n) => String(n).padStart(2, '0');

export default function Experience({ onOpenContact }) {
  const defaultOpen = experience.entries.findIndex((entry) => entry.current);
  const [open, setOpen] = useState(defaultOpen >= 0 ? defaultOpen : 0);

  return (
    <section className="sec" id="experience">
      <div className="wrap">
        <SectionHead kicker={experience.kicker} title={experience.title} />
        <div className="ledger">
          {experience.entries.map((entry, index) => {
            const isOpen = open === index;
            return (
              <article
                key={entry.years}
                className={`ledger-row reveal${entry.current ? ' now' : ''}${isOpen ? ' open' : ''}`}
              >
                <button
                  type="button"
                  className="ledger-head"
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span className="ledger-no mono">{pad(index + 1)}</span>
                  <span className="ledger-years">{entry.years}</span>
                  <span className="ledger-main">
                    <span className="ledger-role">{entry.role}</span>
                    <span className="ledger-org">{entry.org}</span>
                  </span>
                  <span className="ledger-side">
                    {entry.current && <span className="ledger-now mono">Now</span>}
                    <span className="ledger-plus" aria-hidden="true" />
                  </span>
                </button>
                <div className="ledger-body">
                  <div className="ledger-inner">
                    {entry.tags?.length > 0 && (
                      <ul className="ledger-tags">
                        {entry.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    )}
                    <ul className="ledger-points">
                      {entry.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="ledger-foot">
          <p className="ledger-note mono">Full record available on request</p>
          <button className="btn" type="button" onClick={onOpenContact}>
            Get in touch <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
