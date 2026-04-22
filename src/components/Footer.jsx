import { Phone, Mail, MapPin } from 'lucide-react';

function IInstagram() {
  return (
    <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}
function IFacebook() {
  return (
    <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function ILinkedin() {
  return (
    <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const NAV_LINKS = [
  { id: 'servicios', label: 'Servicios' },
  { id: 'nosotros',  label: 'Nosotros' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'proceso',   label: 'Proceso' },
  { id: 'contacto',  label: 'Contacto' },
];

export default function Footer() {
  return (
    <footer id="contacto" className="footer">
      <div className="footer__inner">
        <div className="footer__top">

          {/* Brand */}
          <div className="footer__brand">
            <span className="footer__brand-name">Dreams Constructions</span>
            <p>
              Más de 15 años construyendo espacios que transforman vidas.
              Calidad, precisión y pasión en cada proyecto.
            </p>
          </div>

          {/* Nav */}
          <div className="footer__col">
            <h4>Navegación</h4>
            {NAV_LINKS.map(l => (
              <a key={l.id} href={`#${l.id}`}>{l.label}</a>
            ))}
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4>Contacto</h4>
            <a href="tel:+34912345678">
              <Phone size={13} color="var(--pink)" />
              +34 912 345 678
            </a>
            <a href="mailto:info@dreamsconstructions.com">
              <Mail size={13} color="var(--pink)" />
              info@dreamsconstructions.com
            </a>
            <a href="#">
              <MapPin size={13} color="var(--pink)" />
              Madrid, España
            </a>
          </div>

        </div>


        {/* Bottom bar */}
        <div className="footer__bottom">
          <div>© 2026 Dreams Constructions. Todos los derechos reservados.</div>
          <div>
            <a href="#">Privacidad</a>
            <a href="#">Términos</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
