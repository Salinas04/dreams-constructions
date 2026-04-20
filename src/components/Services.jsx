import { Home, Building2, Wrench, Ruler, ClipboardList, MessageSquare, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

const SERVICES = [
  { Icon: Home,          title: 'Construcción Residencial', desc: 'Casas y viviendas unifamiliares diseñadas con precisión y materiales de primera calidad.' },
  { Icon: Building2,     title: 'Obras Comerciales',        desc: 'Edificios corporativos y espacios comerciales que potencian tu negocio y marca.' },
  { Icon: Wrench,        title: 'Remodelaciones',           desc: 'Transformamos espacios existentes con renovaciones integrales de alto impacto visual.' },
  { Icon: Ruler,         title: 'Diseño Estructural',       desc: 'Ingeniería estructural avanzada para proyectos seguros, eficientes y duraderos.' },
  { Icon: ClipboardList, title: 'Gestión de Proyectos',     desc: 'Coordinación integral para entregar en tiempo, forma y dentro del presupuesto acordado.' },
  { Icon: MessageSquare, title: 'Consultoría Técnica',      desc: 'Asesoramiento experto en cada etapa del proceso constructivo de tu proyecto.' },
];

export default function Services() {
  return (
    <section id="servicios" className="section" style={{ backgroundColor: 'var(--bg-alt)' }}
      aria-labelledby="services-title">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-eyebrow">Lo que hacemos</p>
          <h2 className="section-title" id="services-title">Nuestros Servicios</h2>
          <p className="section-subtitle">
            Soluciones integrales de construcción adaptadas a cada proyecto y necesidad.
          </p>
        </Reveal>

        <div className="services-grid">
          {SERVICES.map(({ Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 80}>
              <article className="service-card">
                <div className="service-card__icon" aria-hidden="true">
                  <Icon size={22} color="var(--pink)" />
                </div>
                <h3 className="service-card__title">{title}</h3>
                <p className="service-card__desc">{desc}</p>
                <div className="service-card__arrow" aria-hidden="true">
                  Saber más <ArrowRight size={14} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
