import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useModal, useContent } from '../lib/context.js';
import { Close, ArrowRight } from './Icons.jsx';

const LINKS = [
  { to: '/projects', label: 'Projects', key: 'projects' },
  { to: '/#works', label: 'Works' },
  { to: '/about', label: 'About', key: 'about' },
  { to: '/#contact', label: 'Contact' },
];

export default function Header({ active }) {
  const modal = useModal();
  const content = useContent();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const email = content?.contact?.email || 'merebashvilimariam04@gmail.com';

  // Close the menu on navigation; lock page scroll and listen for Escape while it is open.
  useEffect(() => { setOpen(false); }, [location.pathname, location.hash]);
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <>
      <header className="header">
        <Link to="/" className="brand">
          <span className="brand-dot" />
          <span className="brand-text">MARIAM / FOR BUSINESS</span>
        </Link>
        <nav className="navlinks" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className={active && active === l.key ? 'active' : undefined}>{l.label}</Link>
          ))}
        </nav>
        <button type="button" className="nav-cta btn" onClick={() => modal.open('consult')}>
          Free consultation
        </button>
        <button type="button" className="burger" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 8h16M4 16h16" /></svg>
        </button>
      </header>

      {open && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-menu-top">
            <span className="brand">
              <span className="brand-dot" />
              <span className="brand-text">MARIAM / FOR BUSINESS</span>
            </span>
            <button type="button" className="burger" onClick={() => setOpen(false)} aria-label="Close menu" autoFocus>
              <Close />
            </button>
          </div>
          <nav className="mobile-menu-links" aria-label="Main">
            {LINKS.map((l, i) => (
              // Unlock page scroll right away, so the scroll to the section is not blocked.
              <Link key={l.to} to={l.to} onClick={() => { document.body.style.overflow = ''; setOpen(false); }}>
                <span className="mm-label">{l.label}</span>
                <span className="mm-num">{String(i + 1).padStart(2, '0')}</span>
              </Link>
            ))}
          </nav>
          <div className="mobile-menu-foot">
            <button type="button" className="cta-btn" onClick={() => { setOpen(false); modal.open('consult'); }}>
              Free consultation <ArrowRight />
            </button>
            <a href={`mailto:${email}`} className="mm-mail">{email}</a>
          </div>
        </div>
      )}
    </>
  );
}
