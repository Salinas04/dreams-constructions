import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';

const PROJECTS = [
  {
    img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
    name: 'Villa Serena', category: 'Residencial', year: '2024',
  },
  {
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    name: 'Torre Meridian', category: 'Comercial', year: '2023',
  },
  {
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    name: 'Residencia Oak', category: 'Residencial', year: '2024',
  },
  {
    img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    name: 'Centro Nexus', category: 'Comercial', year: '2023',
  },
];

export default function Projects() {
  return (
    <section id="proyectos" className="section" style={{ backgroundColor: 'var(--bg-alt)' }}
      aria-labelledby="projects-title">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-eyebrow">Nuestro portafolio</p>
          <h2 className="section-title" id="projects-title">Proyectos Destacados</h2>
          <p className="section-subtitle">
            Cada proyecto refleja nuestro compromiso con la excelencia y la innovación.
          </p>
        </Reveal>

        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} scale delay={i * 100}>
              <article className="project-card">
                <img
                  src={p.img}
                  alt={`${p.name} — proyecto ${p.category.toLowerCase()} ${p.year}`}
                  loading="lazy"
                  decoding="async"
                />
                <div className="project-overlay" aria-hidden="true" />
                <div className="project-info">
                  <p className="project-category">{p.category} · {p.year}</p>
                  <h3 className="project-name">{p.name}</h3>
                  <div className="project-card__view">
                    Ver proyecto <ArrowUpRight size={14} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
