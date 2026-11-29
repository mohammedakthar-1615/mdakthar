import { useEffect, useRef } from 'react';
import { profile, nav } from '../data.js';
import { ArrowRight } from './Icons.jsx';

export default function MobileMenu({ open, onClose, activeId, onOpenContact }) {
  const dialogRef = useRef(null);
  const firstLinkRef = useRef(null);
  const lastFocused = useRef(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return undefined;

    if (open && !dlg.open) {
      lastFocused.current = document.activeElement;
      dlg.showModal();
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => firstLinkRef.current?.focus());
    } else if (!open && dlg.open) {
      dlg.close();
      lastFocused.current?.focus?.();
    }
    if (!open) document.body.style.overflow = '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => {
    document.body.style.overflow = '';
    onClose();
  };

  const go = (event, href) => {
    event.preventDefault();
    const id = href.replace('#', '');
    close();
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <dialog
      id="site-menu"
      className="contents-menu"
      ref={dialogRef}
      aria-labelledby="contents-title"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="contents-inner">
        <div className="contents-top">
          <a className="brand" href="#top" onClick={(event) => go(event, '#top')}>
            <span className="brand-mark" aria-hidden="true">
              {profile.monogram}
            </span>
            <span className="brand-name">
              {profile.name}
              <small>{profile.brandNote}</small>
            </span>
          </a>
          <button className="menu-close" type="button" onClick={close} aria-label="Close menu">
            ×
          </button>
        </div>

        <p className="mono contents-kicker" id="contents-title">
          Contents
        </p>

        <nav aria-label="Mobile sections">
          <ol className="contents-list">
            {nav.map((item, index) => {
              const id = item.href.replace('#', '');
              const active = activeId === id;
              return (
                <li key={item.href}>
                  <a
                    ref={index === 0 ? firstLinkRef : undefined}
                    className={`contents-link${active ? ' is-active' : ''}`}
                    href={item.href}
                    aria-current={active ? 'true' : undefined}
                    onClick={(event) => go(event, item.href)}
                  >
                    <span className="contents-no mono">{String(index + 1).padStart(2, '0')}</span>
                    <span className="contents-name">{item.label}</span>
                    <ArrowRight />
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="contents-foot">
          <button
            className="btn primary"
            type="button"
            onClick={() => {
              close();
              onOpenContact();
            }}
          >
            Start a conversation <ArrowRight />
          </button>
          <p className="mono contents-meta">
            {profile.location} · {profile.year}
          </p>
        </div>
      </div>
    </dialog>
  );
}
