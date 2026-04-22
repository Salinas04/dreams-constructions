const ITEMS = [
  'Residencial',
  'Obras Comerciales',
  'Remodelaciones',
  'Diseño Estructural',
  'Gestión Integral',
  'Consultoría Técnica',
];

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {doubled.map((t, i) => (
          <span key={i} className="marquee__item">{t}</span>
        ))}
      </div>
    </div>
  );
}
