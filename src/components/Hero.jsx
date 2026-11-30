import { profile, stats, marquee, heroArt } from '../data.js';
import { usePointerParallax, useCountUp, useMagnetic } from '../hooks.js';
import { ArrowRight } from './Icons.jsx';

function Stat({ stat }) {
  const [ref, value] = useCountUp(stat.value ?? 0);
  return (
    <div>
      <dt className="mono">{stat.label}</dt>
      {stat.text ? (
        <dd className="text">{stat.text}</dd>
      ) : (
        <dd ref={ref}>
          {value}
          {stat.suffix}
        </dd>
      )}
    </div>
  );
}

export default function Hero({ onOpenContact }) {
  const { areaRef, artRef } = usePointerParallax();
  const magnet = useMagnetic();
  const initials = profile.name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const stampText = `${profile.name} · ${profile.year} · `.toUpperCase().repeat(2);

  return (
    <section className="hero hero-cover" id="hero" ref={areaRef}>
      <div className="wrap hero-wrap">
        {/* <span className="cover-spine mono" aria-hidden="true">
          {profile.brandNote}
        </span> */}

        {/* <div className="cover-bar mono">
          <span>{profile.brandNote}</span>
          <span className="cover-bar-mid">{profile.location}</span>
          <span>{profile.role}</span>
        </div> */}

        <div className="cover-grid">
          <div className="cover-copy">
            <p className="kicker">
              <span className="live" aria-hidden="true" />
              {marquee.slice(0, 3).join(' · ')}
            </p>

            <h1 className="title name-title">
              {profile.headline.map((line) => {
                const text = line.text || line.em;
                return (
                  <span className="line" key={text}>
                    <span className="line-in">
                      <span className="line-ghost" aria-hidden="true">
                        {text}
                      </span>
                      <span className="line-real">
                        {line.text}
                        {line.em && <em>{line.em}</em>}
                      </span>
                    </span>
                  </span>
                );
              })}
              <span className="sr-only">— Full-Stack &amp; Mobile App Developer</span>
            </h1>

            <p className="designation mono">{profile.role}</p>
            <p className="lede">{profile.lede}</p>

            <div className="cta">
              <a className="btn primary" href="#work" {...magnet}>
                View my work <ArrowRight />
              </a>
              <button className="btn" type="button" onClick={onOpenContact} {...magnet}>
                Get in touch
              </button>
            </div>
          </div>

          <figure className="cover-art">
            <div className="art plate" ref={artRef}>
              <div className="plate-grid p1" aria-hidden="true" />
              <div className="plate-shape p2" aria-hidden="true" />
              <div className="plate-dots p3" aria-hidden="true" />
              <div className="plate-ring" aria-hidden="true" />

              <span className="plate-mono" data-ghost={initials} aria-hidden="true">
                {initials}
              </span>

              <img
                className="portrait"
                src={profile.portrait}
                alt={profile.name}
                onError={(e) => e.currentTarget.classList.add('portrait-fallback')}
              />
              <div className="plate-scan" aria-hidden="true" />

              <div className="code-card" aria-hidden="true">
                <div className="code-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <p className="code-path">~/akthar</p>
                <p className="code-line">
                  <span className="code-key">role</span> ={' '}
                  <span className="code-str">&quot;{heroArt.currentRole}&quot;</span>
                </p>
                <p className="code-line">
                  <span className="code-key">stack</span> = [
                  <span className="code-str">&quot;React&quot;</span>,{' '}
                  <span className="code-str">&quot;Node&quot;</span>,{' '}
                  <span className="code-str">&quot;SQL&quot;</span>]
                </p>
                <p className="code-line code-cursor">
                  <span className="code-caret" />
                </p>
              </div>

              <ul className="orbit-tags" aria-hidden="true">
                {heroArt.stack.map((tag, i) => (
                  <li className={`orbit-tag ot-${i + 1}`} key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="status-card" aria-hidden="true">
                <span className="status-dot" />
                <span className="status-label">Currently</span>
                <strong className="status-role">{heroArt.currentRole}</strong>
                <span className="status-org">@ {heroArt.company}</span>
              </div>

              <span className="meta-tick" aria-hidden="true">
                {heroArt.coords}
              </span>
            </div>

            <div className="stamp" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <defs>
                  <path
                    id="stamp-path"
                    d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
                  />
                </defs>
                <text>
                  <textPath href="#stamp-path">{stampText}</textPath>
                </text>
                <circle className="stamp-core" cx="60" cy="60" r="30" />
                <text className="stamp-ma" x="60" y="65" textAnchor="middle">
                  {initials}
                </text>
              </svg>
            </div>

            <figcaption className="fig mono">{profile.portraitCaption}</figcaption>
          </figure>
        </div>

        <dl className="facts cover-facts">
          {stats.map((stat) => (
            <Stat key={stat.label} stat={stat} />
          ))}
        </dl>
      </div>
    </section>
  );
}
