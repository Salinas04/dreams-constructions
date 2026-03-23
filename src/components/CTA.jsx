import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

export default function CTA() {
  return (
    <section className="cta" aria-label="Llamada a la acción">
      <Reveal style={{ maxWidth: '760px', margin: '0 auto' }}>
        <p className="cta__eyebrow">¿Listo para empezar?</p>
        <h2 className="cta__title">
          Hagamos realidad tu<br />proyecto hoy
        </h2>
        <p className="cta__desc">
          Contáctanos y recibe una consulta gratuita con nuestros especialistas.
          Sin compromiso, con toda la ilusión.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <a href="#contacto">
            <button className="btn btn--dark" aria-label="Ir al formulario de contacto">
              Contáctanos hoy <ArrowRight size={16} aria-hidden="true" />
            </button>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
