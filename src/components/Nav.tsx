import { useEffect, useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { scrollToId } from '../utils';

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'token', label: 'Token' },
  { id: 'community', label: 'Community' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (e: MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="nav-logo" onClick={(e) => go(e, 'top')} aria-label="DEVFEE home">
          <Logo />
        </a>

        <nav className="nav-links" aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => go(e, l.id)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <span className="nav-ticker mono">$DEVFEE</span>
          <button
            className="nav-toggle"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
        {LINKS.map((l, i) => (
          <a key={l.id} href={`#${l.id}`} onClick={(e) => go(e, l.id)} tabIndex={open ? 0 : -1}>
            <span className="mono dim">0{i + 1}</span>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
