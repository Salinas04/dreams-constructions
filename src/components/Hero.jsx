import { useRef, useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

/* ── Count-up hook ── */
function useCountUp(target, duration = 1600) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started) {
        started = true;
        const startTime = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setVal(Math.round(target * eased));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [target, duration]);
  return [val, ref];
}

/* ── Hero title words ── */
const HERO_TITLE_LINES = [
  ['Construimos', 'los', 'espacios'],
  ['que', 'siempre', { em: 'soñaste' }],
];

export default function Hero() {
  const [v1, ref1] = useCountUp(200);
  const [v2, ref2] = useCountUp(15);
  const [v3, ref3] = useCountUp(98);
  const [v4, ref4] = useCountUp(42);
  let wi = 0;

  return (
    <section id="inicio" className="hero">
      {/* Background */}
      <div className="hero__bg">
        <div className="hero__bg-img" />
      </div>
      <div className="hero__grid" aria-hidden="true" />

      {/* Main content */}
      <div className="hero__content">
        <div className="hero__headline-wrap">

          <h1 className="hero__title">
            {HERO_TITLE_LINES.map((line, li) => (
              <span key={li} style={{ display: 'block' }}>
                {line.map((w, i) => {
                  const delay = 300 + (wi++) * 110;
                  const isEm = typeof w === 'object';
                  const text = isEm ? w.em : w;
                  return (
                    <span key={i}>
                      <span className="word">
                        <span style={{ animationDelay: `${delay}ms` }}>
                          {isEm ? <em>{text}</em> : text}
                        </span>
                      </span>
                      {i < line.length - 1 ? '\u00a0' : null}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          <div className="hero__cta">
            <a href="#proyectos">
              <button className="btn btn--primary">
                <span>Ver portafolio</span>
                <ArrowRight size={14} />
              </button>
            </a>
            <a href="#contacto">
              <button className="btn btn--ghost">
                <span>Agendar consulta</span>
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
