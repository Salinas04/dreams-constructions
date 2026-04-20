import { useState, useEffect, useCallback } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const LINKS = [
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Contacto', href: '#contacto' },
];

const SECTION_IDS = ['inicio', 'nosotros', 'servicios', 'proyectos', 'proceso', 'contacto'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');

  const onScroll = useCallback(() => {
    setScrolled(window.scrollY > 60);

    // Scroll progress
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    setScrollProgress(docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0);

    // Active section detection
    const scrollY = window.scrollY + 120;
    for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
      const el = document.getElementById(SECTION_IDS[i]);
      if (el && el.offsetTop <= scrollY) {
        setActiveSection(SECTION_IDS[i]);
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  const close = () => setMenuOpen(false);

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progreso de lectura"
      />

      <header className={`navbar ${scrolled ? 'navbar--scrolled' : 'navbar--top'}`} role="banner">
        <div className="navbar__inner">
          <Logo light={!scrolled} />

          <nav className="navbar__links" aria-label="Navegación principal">
            {LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className={`nav-link${activeSection === href.slice(1) ? ' nav-link--active' : ''}`}
                style={{ color: scrolled ? 'var(--text)' : 'rgba(255,255,255,0.85)' }}
              >
                {label}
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
              ? <X size={26} color={scrolled ? 'var(--text)' : '#fff'} />
              : <Menu size={26} color={scrolled ? 'var(--text)' : '#fff'} />
            }
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-menu" className="navbar__mobile" aria-label="Menú móvil">
            {LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className={`nav-link${activeSection === href.slice(1) ? ' nav-link--active' : ''}`}
                style={{ color: 'var(--text)', fontSize: '0.95rem' }}
                onClick={close}
              >
                {label}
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
    </>
  );
}
