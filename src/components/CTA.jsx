import { Phone, Mail } from 'lucide-react';
import Reveal from './Reveal';

export default function CTA() {
  return (
    <section className="cta-band" aria-label="Contacto">
      <div className="cta-band__bg-text" aria-hidden="true">dreams</div>
      <Reveal className="cta-band__inner">
        <p className="eyebrow">¿Listo para empezar?</p>
        <h2>
          Hagamos realidad<br />tu <em>proyecto</em> hoy
        </h2>
        <p>
          Contáctanos y recibe una consulta gratuita con nuestros especialistas.
          Sin compromiso, con toda la ilusión.
        </p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="tel:+34912345678">
            <button className="btn btn--dark">
              <Phone size={14} />
              <span>Llamar ahora</span>
            </button>
          </a>
          <a href="mailto:info@dreamsconstructions.com">
            <button className="btn btn--ghost">
              <Mail size={14} />
              <span>Escríbenos</span>
            </button>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
