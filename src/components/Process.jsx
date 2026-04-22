import { useState } from 'react';
import Reveal from './Reveal';

const STEPS = [
  { n: '01', title: 'Consulta inicial',       desc: 'Reunión para entender tu visión, necesidades y presupuesto. Te escuchamos antes de proponer nada.',                 tags: ['Brief', 'Presupuesto', 'Alcance'] },
  { n: '02', title: 'Diseño y planificación', desc: 'Elaboramos planos técnicos, renders 3D fotorrealistas y cronograma detallado del proyecto completo.',               tags: ['Planos', 'Render 3D', 'Cronograma'] },
  { n: '03', title: 'Ejecución',              desc: 'Construcción con materiales premium y supervisión técnica permanente. Reportes semanales en tu móvil.',              tags: ['Obra', 'Supervisión', 'Seguimiento'] },
  { n: '04', title: 'Entrega final',          desc: 'Inspección minuciosa, documentación completa y garantía post-obra de dos años incluida.',                           tags: ['QA', 'Documentación', 'Garantía'] },
];

export default function Process() {
  const [active, setActive] = useState(0);

  return (
    <section id="proceso" className="section process">
      <div className="container">
        <div className="process__inner">
          {/* Sticky left panel */}
          <Reveal className="process__sticky">
            <p className="eyebrow">05 · Cómo trabajamos</p>
            <h2 className="section-title" style={{ marginTop: 20 }}>
              Un proceso<br /><em>predecible</em>
            </h2>
            <p style={{ marginTop: 24, color: 'var(--muted)', lineHeight: 1.7, fontSize: '1rem' }}>
              Cuatro fases claras. Cada una con entregables concretos, fechas firmes y un
              responsable nombrado. Sin improvisación.
            </p>
            {/* Progress bar */}
            <div style={{ marginTop: 32, display: 'flex', gap: 12, alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--muted)' }}>
              <span>Fase {String(active + 1).padStart(2, '0')} / 04</span>
              <div style={{ flex: 1, height: 2, background: 'var(--line)', borderRadius: 999, overflow: 'hidden' }}>
                <div style={{
                  width: `${((active + 1) / STEPS.length) * 100}%`,
                  height: '100%',
                  background: 'var(--pink)',
                  transition: 'width 0.5s cubic-bezier(0.22,1,0.36,1)',
                }} />
              </div>
            </div>
          </Reveal>

          {/* Steps */}
          <Reveal delay={100} className="process__steps">
            {STEPS.map((s, i) => (
              <div
                key={s.n}
                className={`process-step ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
              >
                <div className="process-num">{s.n}</div>
                <div className="process-body">
                  <h3 className="process-title">{s.title}</h3>
                  <p className="process-desc">{s.desc}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
