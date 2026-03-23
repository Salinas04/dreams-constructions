import { useInView } from '../hooks/useInView';

/**
 * Wraps children with a scroll-triggered fade-up (or scale) animation.
 * @param {number} delay - stagger delay in ms
 * @param {boolean} scale - use scale animation instead of fade-up
 */
export default function Reveal({ children, className = '', delay = 0, scale = false, style = {}, ...props }) {
  const [ref, inView] = useInView();
  const animClass = scale ? 'reveal-scale' : 'reveal';

  return (
    <div
      ref={ref}
      className={`${animClass}${inView ? ' in-view' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...props}
    >
      {children}
    </div>
  );
}
