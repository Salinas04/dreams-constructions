import { useState, useEffect, useRef, useCallback } from 'react';

const STATS = [
  { value: 200, suffix: '+', label: 'Proyectos' },
  { value: 15,  suffix: '',  label: 'Años de Experiencia' },
  { value: 98,  suffix: '%', label: 'Satisfacción' },
];

function AnimatedCounter({ target, suffix, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();

          function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          }

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref} className="stat-value">
      {count}<span className="counter-suffix">{suffix}</span>
    </span>
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  const [offsetY, setOffsetY] = useState(0);

  const handleScroll = useCallback(() => {
    if (heroRef.current) {
      const rect = heroRef.current.getBoundingClientRect();
      if (rect.bottom > 0) {
        setOffsetY(window.scrollY * 0.3);
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <section className="hero" id="inicio" aria-label="Portada principal" ref={heroRef}
      style={{ backgroundPositionY: `${offsetY}px` }}>
      <div className="hero__overlay" aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />

      <div className="hero__content">
        <div className="hero__badge">
          <span className="hero__badge-dot" aria-hidden="true" />
          <span className="hero__badge-text">Construcción de Excelencia</span>
        </div>

        <h1 className="hero__title">
          Construimos los espacios<br />que siempre <em>soñaste</em>
        </h1>

        <p className="hero__desc">
          Más de 15 años transformando visiones en realidades construidas
          con precisión, calidad y pasión.
        </p>

        <div className="hero__cta">
          <a href="#proyectos">
            <button className="btn btn--primary">Ver Proyectos</button>
          </a>
          <a href="#nosotros">
            <button className="btn btn--outline">Conocer más</button>
          </a>
        </div>
      </div>

      <div className="hero__stats" role="list" aria-label="Estadísticas clave">
        {STATS.map(({ value, suffix, label }) => (
          <div key={label} className="stat-card" role="listitem">
            <AnimatedCounter target={value} suffix={suffix} />
            <div className="stat-label">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
