import { Home, Building2, Wrench, Ruler, ClipboardList, MessageSquare, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

const SERVICES = [
  { Icon: Home,          title: 'Construcción Residencial', desc: 'Casas unifamiliares diseñadas con precisión y materiales premium que perduran generaciones.' },
  { Icon: Building2,     title: 'Obras Comerciales',        desc: 'Edificios corporativos y espacios retail que potencian tu marca y tu operación diaria.' },
  { Icon: Wrench,        title: 'Remodelaciones',           desc: 'Transformamos espacios existentes con renovaciones integrales de alto impacto visual.' },
  { Icon: Ruler,         title: 'Diseño Estructural',       desc: 'Ingeniería avanzada para proyectos seguros, eficientes y con vida útil extendida.' },
  { Icon: ClipboardList, title: 'Gestión de Proyectos',     desc: 'Coordinación integral para entregar en tiempo, forma y dentro del presupuesto acordado.' },
  { Icon: MessageSquare, title: 'Consultoría Técnica',      desc: 'Asesoramiento experto en cada etapa del proceso constructivo de tu proyecto.' },
];

export default function Services() {
  return (
    <section id="servicios" className="section services">
      <div className="container">
        {/* Header */}
        <div className="services__header">
          <Reveal>
            <p className="eyebrow">01 · Lo que hacemos</p>
            <h2 className="section-title" style={{ marginTop: 20 }}>
              Servicios integrales<br />de <em>principio a fin</em>
            </h2>
          </Reveal>
          <Reveal delay={120} className="services__header-right">
            <p>
              Seis disciplinas coordinadas bajo un único equipo — desde el primer boceto hasta
              la entrega de llaves. Sin intermediarios, sin sorpresas.
            </p>
          </Reveal>
        </div>

        {/* Grid */}
        <div className="services-grid">
          {SERVICES.map((s, i) => {
            const Ico = s.Icon;
            return (
              <Reveal key={s.title} delay={i * 60} as="article" className="service-card">
                <div className="service-card__num">0{i + 1} / 06</div>
                <div className="service-card__icon-wrap">
                  <Ico size={22} />
                </div>
                <h3 className="service-card__title">{s.title}</h3>
                <p className="service-card__desc">{s.desc}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
