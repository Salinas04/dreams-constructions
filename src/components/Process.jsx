import Reveal from './Reveal';

const STEPS = [
  { num: '01', title: 'Consulta Inicial',       desc: 'Reunión para entender tu visión, necesidades y presupuesto disponible.' },
  { num: '02', title: 'Diseño y Planificación', desc: 'Elaboramos planos, renders 3D y cronograma detallado del proyecto.' },
  { num: '03', title: 'Ejecución',              desc: 'Construcción con materiales premium y supervisión técnica permanente.' },
  { num: '04', title: 'Entrega Final',          desc: 'Inspección, documentación completa y garantía post-obra incluida.' },
];

export default function Process() {
  return (
    <section id="proceso" className="section" style={{ backgroundColor: 'var(--white)' }}
      aria-labelledby="process-title">
      <div className="container" style={{ maxWidth: '1100px' }}>
        <Reveal className="section-header">
          <p className="section-eyebrow">Cómo trabajamos</p>
          <h2 className="section-title" id="process-title">Nuestro Proceso</h2>
        </Reveal>

        <div className="process-grid">
          <div className="process-line" aria-hidden="true" />
          {STEPS.map((step, i) => (
            <Reveal key={step.num} delay={i * 120}>
              <div className="process-step">
                <div className="process-num" aria-hidden="true">{step.num}</div>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__desc">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
