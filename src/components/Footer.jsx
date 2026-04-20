import { Phone, Mail, MapPin } from 'lucide-react';
import Logo from './Logo';
import { Instagram, Facebook, Linkedin, Twitter } from './SocialIcons';
import Reveal from './Reveal';

const SOCIALS = [
  { Icon: Instagram, label: 'Instagram' },
  { Icon: Facebook,  label: 'Facebook' },
  { Icon: Linkedin,  label: 'LinkedIn' },
  { Icon: Twitter,   label: 'Twitter / X' },
];

const NAV_LINKS = ['Nosotros', 'Servicios', 'Proyectos', 'Proceso', 'Contacto'];

const SERVICES = [
  'Construcción Residencial',
  'Obras Comerciales',
  'Remodelaciones',
  'Diseño Estructural',
];

const CONTACT = [
  { Icon: Phone,  text: '+34 912 345 678',              href: 'tel:+34912345678' },
  { Icon: Mail,   text: 'info@dreamsconstructions.com', href: 'mailto:info@dreamsconstructions.com' },
  { Icon: MapPin, text: 'Madrid, España',               href: null },
];

export default function Footer() {
  return (
    <footer id="contacto" className="footer" aria-label="Pie de página">
      <div className="container">
        <div className="footer__grid">

          <Reveal>
            <Logo light />
            <p className="footer__desc">
              Más de 15 años construyendo espacios que transforman vidas.
              Calidad, precisión y pasión en cada proyecto.
            </p>
            <div className="footer__socials">
              {SOCIALS.map(({ Icon, label }) => (
                <button key={label} className="social-btn" aria-label={label}>
                  <Icon size={15} color="rgba(255,255,255,0.6)" />
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <nav aria-label="Navegación footer">
              <h3 className="footer__col-title">Navegación</h3>
              <div className="footer__links">
                {NAV_LINKS.map(link => (
                  <a key={link} href={`#${link.toLowerCase()}`} className="footer__link">
                    {link}
                  </a>
                ))}
              </div>
            </nav>
          </Reveal>

          <Reveal delay={200}>
            <div>
              <h3 className="footer__col-title">Servicios</h3>
              <div className="footer__links">
                {SERVICES.map(s => (
                  <span key={s} className="footer__link" style={{ cursor: 'default' }}>{s}</span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <address style={{ fontStyle: 'normal' }}>
              <h3 className="footer__col-title">Contacto</h3>
              <div className="footer__contact">
                {CONTACT.map(({ Icon, text, href }) => (
                  <div key={text} className="footer__contact-item">
                    <Icon size={15} color="var(--pink)"
                      style={{ marginTop: '2px', flexShrink: 0 }} aria-hidden="true" />
                    {href
                      ? <a href={href} className="footer__contact-text footer__link">{text}</a>
                      : <span className="footer__contact-text">{text}</span>
                    }
                  </div>
                ))}
              </div>
            </address>
          </Reveal>

        </div>

        <div className="footer__divider" aria-hidden="true" />

        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} Dreams Constructions. Todos los derechos reservados.
          </p>
          <div className="footer__legal">
            <a href="#">Política de privacidad</a>
            <a href="#">Términos de uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
