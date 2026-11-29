import { useState } from 'react';
import { useScrollProgress, useScrolled, useActiveSection } from '../hooks.js';
import { profile, nav } from '../data.js';
import MobileMenu from './MobileMenu.jsx';

const SECTION_IDS = nav.map((item) => item.href.replace('#', ''));

export default function Masthead({ onOpenContact }) {
  const barRef = useScrollProgress();
  const scrolled = useScrolled();
  const active = useActiveSection(SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`masthead${scrolled ? ' is-scrolled' : ''}`}>
      <div className="wrap mast-in">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            {profile.monogram}
          </span>
          <span className="brand-name">
            {profile.name}
            <small>{profile.brandNote}</small>
          </span>
        </a>

        <nav className="nav" aria-label="Sections">
          {nav.map((item, index) => {
            const id = item.href.replace('#', '');
            const isActive = active === id;
            return (
              <a
                key={item.href}
                className={`nav-link${isActive ? ' is-active' : ''}`}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
              >
                <span className="nav-no" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="mast-right">
          <button className="btn mast-cta" type="button" onClick={onOpenContact}>
            Let's discuss
          </button>
          <button
            className="menu-btn"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen(true)}
          >
            <span className="menu-label mono">Menu</span>
            <span className="menu-icon" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <div className="progress" ref={barRef} aria-hidden="true" />

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeId={active}
        onOpenContact={onOpenContact}
      />
    </header>
  );
}
