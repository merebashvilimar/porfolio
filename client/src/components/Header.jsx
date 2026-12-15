import { Link } from 'react-router-dom';
import { useModal } from '../lib/context.js';

export default function Header({ active }) {
  const modal = useModal();
  return (
    <header className="header">
      <Link to="/" className="brand">
        <span className="brand-dot" />
        <span className="brand-text">MARIAM / FOR BUSINESS</span>
      </Link>
      <nav className="navlinks" aria-label="Main">
        <Link to="/#projects">Projects</Link>
        <Link to="/#works">Works</Link>
        <Link to="/about" className={active === 'about' ? 'active' : undefined}>About</Link>
        <Link to="/#contact">Contact</Link>
      </nav>
      <button type="button" className="nav-cta btn" onClick={() => modal.open('consult')}>
        Free consultation
      </button>
    </header>
  );
}
