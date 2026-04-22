import { useState, useEffect } from 'react';
import { Phone, ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'servicios', label: 'Servicios' },
  { id: 'nosotros',  label: 'Nosotros' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'proceso',   label: 'Proceso' },
  { id: 'contacto',  label: 'Contacto' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('inicio');
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Close on Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = ['inicio', ...NAV_LINKS.map(l => l.id)];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= 120 && r.bottom > 120) { setActive(id); break; }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : 'navbar--top'}`}>
        <div className="navbar__inner">
          {/* Brand */}
          <a href="#inicio" className="brand">
            <img
              src="/Dreams logo.png"
              alt="Dreams Constructions"
              style={{
                height: '60px',
                width: 'auto',
                filter: scrolled ? 'none' : 'brightness(0) invert(1)',
                transition: 'filter 0.35s',
              }}
            />
          </a>

          {/* Desktop nav */}
          <nav className="navbar__links" aria-label="Navegación principal">
            {NAV_LINKS.map(l => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={`nav-link ${active === l.id ? 'active' : ''}`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA area */}
          <div className="navbar__cta">
            <a href="tel:+34912345678" className="nav-phone">
              <Phone size={13} /> +34 912 345 678
            </a>
            <a href="#contacto">
              <button className="btn btn--primary" style={{ padding: '11px 20px' }}>
                <span>Contacto</span>
                <ArrowUpRight size={13} />
              </button>
            </a>
            <button
              className="hamburger"
              onClick={() => setMenuOpen(v => !v)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu — portal-style overlay outside header */}
      {menuOpen && (
        <div className="navbar__mobile" role="dialog" aria-modal="true" aria-label="Menú móvil">
          <nav className="mobile-menu__links">
            {NAV_LINKS.map((l, i) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className="mobile-link"
                onClick={close}
              >
                {l.label}
                <em>0{i + 1}</em>
              </a>
            ))}
          </nav>

          <div className="mobile-menu__footer">
            <a href="tel:+34912345678" className="mobile-menu__phone">
              +34 912 345 678
            </a>
            <a href="#contacto" onClick={close}>
              <button className="btn btn--primary" style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>
                Contacto
              </button>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
