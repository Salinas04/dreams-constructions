import { Check } from 'lucide-react';
import Reveal from './Reveal';

const WHY_US = [
  'Más de 200 proyectos completados en toda la Comunidad de Madrid',
  'Materiales de primera calidad con proveedores certificados',
  'Equipo técnico multidisciplinar con certificaciones internacionales',
  'Transparencia total: presupuestos detallados sin costos ocultos',
];

export default function About() {
  return (
    <section id="nosotros" className="section about">
      <div className="container">
        <div className="about__grid">
          {/* Visual column */}
          <Reveal className="about__visual">
            <div className="about__visual-main" />
            <div className="about__badge">
              <strong>15</strong> años transformando Madrid
            </div>
            <div className="about__float">
              <div className="about__float-num">98%</div>
              <div className="about__float-label">Clientes que nos recomiendan</div>
              <div className="about__float-bar"><i /></div>
            </div>
          </Reveal>

          {/* Body column */}
          <Reveal delay={120} className="about__body">
            <p className="eyebrow">02 · ¿Por qué elegirnos?</p>
            <h2 className="section-title" style={{ marginTop: 20 }}>
              Calidad que se ve,<br />solidez que <em>se siente</em>
            </h2>
            <p className="about__intro">
              No construimos edificios, construimos lugares que se habitan. Cada proyecto
              pasa por el mismo filtro que nos ha hecho crecer: detalle obsesivo, plazos
              honestos, comunicación diaria.
            </p>
            <ul className="check-list">
              {WHY_US.map((w, i) => (
                <li key={i} className="check-item">
                  <div className="check-item__icon">
                    <Check size={13} />
                  </div>
                  <p>{w}</p>
                  <span className="check-item__plus">+</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
