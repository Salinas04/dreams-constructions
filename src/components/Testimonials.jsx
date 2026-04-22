import { useState, useEffect } from 'react';
import Reveal from './Reveal';

/* inline SVG arrows & star (no lucide equivalent for filled star easily) */
function ArrowLeft() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );
}
function ArrowRight() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}
function Star() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

const TESTIMONIALS = [
  {
    quote: 'Dreams Constructions transformó completamente nuestra visión. El nivel de detalle, la puntualidad y la calidad de los acabados superaron todas nuestras expectativas.',
    name: 'María Rodríguez', role: 'CEO · Grupo Meridian', avatar: 'MR',
    meta: [{ k: 'Proyecto', v: 'Torre Meridian' }, { k: 'Duración', v: '14 meses' }, { k: 'Valor', v: '€4.2M' }],
  },
  {
    quote: 'Confiamos en ellos la remodelación completa de nuestro hogar familiar. La transparencia durante toda la obra y los acabados hicieron que recomendáramos sin dudar.',
    name: 'Javier Sánchez', role: 'Propietario · Villa Serena', avatar: 'JS',
    meta: [{ k: 'Proyecto', v: 'Villa Serena' }, { k: 'Duración', v: '8 meses' }, { k: 'Valor', v: '€1.1M' }],
  },
  {
    quote: 'Un equipo profesional de arriba a abajo. Entregaron dos meses antes de lo previsto sin sacrificar un solo detalle. Ya planeamos el siguiente proyecto juntos.',
    name: 'Laura Mendoza', role: 'Directora · Centro Nexus', avatar: 'LM',
    meta: [{ k: 'Proyecto', v: 'Centro Nexus' }, { k: 'Duración', v: '11 meses' }, { k: 'Valor', v: '€2.8M' }],
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % TESTIMONIALS.length), 7000);
    return () => clearInterval(t);
  }, []);

  const prev = () => setIdx(i => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIdx(i => (i + 1) % TESTIMONIALS.length);

  return (
    <section className="testimonials" aria-label="Testimonios">
      <div className="testimonials__inner">
        {/* Head */}
        <div className="testimonials__head">
          <Reveal>
            <p className="eyebrow">03 · Voces de clientes</p>
            <h2 className="section-title" style={{ marginTop: 20, color: 'var(--white)' }}>
              La confianza<br />construye <em>legado</em>
            </h2>
          </Reveal>
          <div className="testimonials__nav">
            <button className="tnav-btn" onClick={prev} aria-label="Testimonio anterior">
              <ArrowLeft />
            </button>
            <button className="tnav-btn" onClick={next} aria-label="Testimonio siguiente">
              <ArrowRight />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="testi-stage">
          {TESTIMONIALS.map((t, i) => (
            <article key={i} className={`testi-card ${i === idx ? 'active' : ''}`}>
              <div>
                <div className="testi-card__mark">"</div>
                <p className="testi-card__quote">{t.quote}</p>
              </div>
              <div className="testi-side">
                <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
                  <div className="testi-avatar">{t.avatar}</div>
                  <div>
                    <div style={{ display: 'flex', gap: 2, marginBottom: 8, color: 'var(--pink)' }}>
                      {[...Array(5)].map((_, j) => <Star key={j} />)}
                    </div>
                    <div className="testi-name">{t.name}</div>
                    <div className="testi-role">{t.role}</div>
                  </div>
                </div>
                <div className="testi-meta">
                  {t.meta.map(m => (
                    <div key={m.k}>
                      {m.k}
                      <strong>{m.v}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Dots */}
        <div className="testi-dots">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              className={`testi-dot ${i === idx ? 'active' : ''}`}
              onClick={() => setIdx(i)}
              aria-label={`Testimonio ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
