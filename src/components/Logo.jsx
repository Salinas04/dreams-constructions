export default function Logo({ light = false }) {
  return (
    <a href="#inicio" aria-label="Dreams Constructions — ir al inicio">
      <img
        src="/Dreams logo.png"
        alt="Dreams Constructions"
        width={120}
        height={48}
        style={{
          height: '48px',
          width: 'auto',
          filter: light ? 'brightness(0) invert(1)' : 'none',
          transition: 'filter 0.35s',
        }}
      />
    </a>
  );
}
