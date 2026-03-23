const STATS = [
  { value: '200+', label: 'Proyectos' },
  { value: '15',   label: 'Años de Experiencia' },
  { value: '98%',  label: 'Satisfacción' },
];

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-label="Portada principal">
      <div className="hero__overlay" aria-hidden="true" />

      <div className="hero__content">
        <p className="hero__eyebrow">Construcción de Excelencia</p>
        <h1 className="hero__title">
          Construimos los espacios<br />que siempre soñaste
        </h1>
        <p className="hero__desc">
          Más de 15 años transformando visiones en realidades construidas
          con precisión, calidad y pasión.
        </p>
        <div className="hero__cta">
          <a href="#proyectos">
            <button className="btn btn--primary" style={{ padding: '14px 34px' }}>
              Ver Proyectos
            </button>
          </a>
          <a href="#nosotros">
            <button className="btn btn--outline" style={{ padding: '14px 34px' }}>
              Conocer más
            </button>
          </a>
        </div>
      </div>

      <div className="hero__stats" role="list" aria-label="Estadísticas clave">
        {STATS.map(({ value, label }) => (
          <div key={label} className="stat-card" role="listitem">
            <div className="stat-value">{value}</div>
            <div className="stat-label">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
