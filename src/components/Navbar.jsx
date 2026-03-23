import { useState, useEffect, useCallback } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const LINKS = ['Nosotros', 'Servicios', 'Proyectos', 'Contacto'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const onScroll = useCallback(() => setScrolled(window.scrollY > 60), []);

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  const close = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : 'navbar--top'}`} role="banner">
      <div className="navbar__inner">
        <Logo light={!scrolled} />

        <nav className="navbar__links" aria-label="Navegación principal">
          {LINKS.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="nav-link"
              style={{ color: scrolled ? '#3D3D3D' : '#fff' }}
            >
              {link}
            </a>
          ))}
          <a href="#contacto">
            <button className="btn btn--primary">Solicitar Presupuesto</button>
          </a>
        </nav>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(v => !v)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen
            ? <X size={26} color={scrolled ? '#3D3D3D' : '#fff'} />
            : <Menu size={26} color={scrolled ? '#3D3D3D' : '#fff'} />
          }
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" className="navbar__mobile" aria-label="Menú móvil">
          {LINKS.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="nav-link"
              style={{ color: '#3D3D3D', fontSize: '0.95rem' }}
              onClick={close}
            >
              {link}
            </a>
          ))}
          <a href="#contacto" onClick={close}>
            <button className="btn btn--primary" style={{ padding: '12px 24px' }}>
              Solicitar Presupuesto
            </button>
          </a>
        </nav>
      )}
    </header>
  );
}
