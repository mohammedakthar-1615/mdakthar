import { skills } from '../data.js';
import SectionHead from './SectionHead.jsx';

export default function Skills() {
  return (
    <section className="sec" id="skills">
      <div className="wrap">
        <SectionHead kicker={skills.kicker} title={skills.title} />
        <p className="skills-hint mono">Swipe to explore</p>
        <div className="index-grid reveal">
          {skills.groups.map((group) => (
            <div key={group.name} className="skill-card">
              <h3>{group.name}</h3>
              <ul>
                {group.items.map(([name, level]) => (
                  <li key={name}>
                    <span className="nm">{name}</span>
                    <span className="lead" />
                    <span className="lv mono">{level}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
