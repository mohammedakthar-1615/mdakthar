import { useEffect, useRef, useState } from 'react';
import { contact, profile } from '../data.js';
import { useMagnetic } from '../hooks.js';
import { ArrowRight } from './Icons.jsx';

export default function ContactModal({ open, onClose }) {
  const dialogRef = useRef(null);
  const [label, setLabel] = useState('Copy email');
  const magnet = useMagnetic();
  const links = contact.links.filter((l) => l.href && l.href !== '#');

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return undefined;
    if (open && !dlg.open) {
      dlg.showModal();
      setLabel('Copy email');
    } else if (!open && dlg.open) {
      dlg.close();
    }
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => {
    document.body.style.overflow = '';
    onClose();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setLabel('Copied');
      setTimeout(() => setLabel('Copy email'), 1600);
    } catch {
      const el = document.getElementById('modal-email');
      if (el) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
      setLabel('Press Ctrl+C');
    }
  };

  return (
    <dialog
      className="contact-modal"
      ref={dialogRef}
      aria-labelledby="contact-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="modal-card">
        <button className="modal-close" type="button" onClick={close} aria-label="Close contact dialog">
          ×
        </button>

        <p className="mono modal-kicker">{contact.kicker}</p>
        <h2 className="modal-title" id="contact-modal-title">
          {contact.heading.before}
          <em>{contact.heading.em}</em>
        </h2>

        <div className="modal-email-row">
          <span className="modal-email" id="modal-email">
            {contact.email}
          </span>
          <button className="btn" type="button" onClick={copy} {...magnet}>
            {label}
          </button>
        </div>

        <ul className="modal-links">
          {links.map((link) => {
            const ext = link.href.startsWith('http');
            return (
              <li key={link.label}>
                <a
                  className="modal-link"
                  href={link.href}
                  {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span>{link.label}</span>
                  <ArrowRight />
                </a>
              </li>
            );
          })}
        </ul>

        {contact.note && <p className="modal-note">{contact.note}</p>}

        <p className="modal-foot mono">Based in {profile.location}</p>
      </div>
    </dialog>
  );
}
