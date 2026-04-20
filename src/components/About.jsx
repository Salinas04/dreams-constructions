import { Check, Star } from 'lucide-react';
import Reveal from './Reveal';

const WHY_US = [
  'Más de 200 proyectos completados exitosamente en toda la región',
  'Materiales de primera calidad con proveedores certificados',
  'Equipo técnico multidisciplinar con certificaciones internacionales',
  'Transparencia total: presupuestos detallados sin costos ocultos',
];

export default function About() {
  return (
    <section id="nosotros" className="section" style={{ backgroundColor: 'var(--white)' }}
      aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <Reveal>
            <p className="section-eyebrow">¿Por qué elegirnos?</p>
            <h2 className="section-title" id="about-title" style={{ marginBottom: '40px', textAlign: 'left' }}>
              Calidad que se ve,<br />solidez que se siente
            </h2>
            <ul className="check-list" aria-label="Razones para elegirnos">
              {WHY_US.map((item, i) => (
                <li key={i} className="check-item">
                  <div className="check-item__icon">
                    <Check size={14} color="var(--pink)" strokeWidth={2.5} aria-hidden="true" />
                  </div>
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={160}>
            <blockquote className="testimonial">
              <div className="testimonial__quote" aria-hidden="true">&ldquo;</div>
              <p className="testimonial__text">
                Dreams Constructions transformó completamente nuestra visión. El nivel de detalle,
                la puntualidad y la calidad de los acabados superaron todas nuestras expectativas.
              </p>
              <footer className="testimonial__author">
                <div className="testimonial__avatar" aria-hidden="true">MR</div>
                <div>
                  <p className="testimonial__name">María Rodríguez</p>
                  <p className="testimonial__role">CEO · Grupo Meridian</p>
                </div>
                <div className="star-row" aria-label="Valoración: 5 estrellas">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} fill="white" color="white" aria-hidden="true" />
                  ))}
                </div>
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
