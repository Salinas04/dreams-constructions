import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

const PROJECTS = [
  { img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1400&q=85', name: 'Villa Serena',    cat: 'Residencial',  year: '2024' },
  { img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=85',  name: 'Torre Meridian',  cat: 'Comercial',    year: '2023' },
  { img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=85',  name: 'Residencia Oak',  cat: 'Residencial',  year: '2024' },
  { img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=85',     name: 'Centro Nexus',    cat: 'Comercial',    year: '2023' },
  { img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=85',  name: 'Ático Retiro',    cat: 'Remodelación', year: '2025' },
  { img: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=900&q=85',  name: 'Loft Salamanca',  cat: 'Remodelación', year: '2024' },
];

export default function Projects() {
  return (
    <section id="proyectos" className="section projects">
      <div className="container">
        <div className="projects__head">
          <Reveal>
            <p className="eyebrow">04 · Portafolio seleccionado</p>
            <h2 className="section-title" style={{ marginTop: 20 }}>
              Proyectos que<br /><em>cuentan historias</em>
            </h2>
          </Reveal>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 60}>
              <a href="#contacto" className="project-card">
                <img src={p.img} alt={p.name} loading="lazy" />
                <div className="project-info">
                  <div>
                    <h3 className="project-name">{p.name}</h3>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
