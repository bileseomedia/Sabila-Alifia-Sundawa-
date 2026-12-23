import React from 'react';
import { useReveal } from '../hooks/useReveal';

/**
 * Wrapper animasi scroll reveal bouncy dengan dukungan staggered delay.
 * Menghormati preferensi `prefers-reduced-motion`.
 */
export function Reveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  as: Component = 'div',
}) {
  const { ref, isVisible } = useReveal();

  const hiddenTransform = {
    up: 'translate-y-8 opacity-0 scale-[0.98]',
    down: '-translate-y-7 opacity-0 scale-[0.98]',
    left: 'translate-x-8 opacity-0',
    right: '-translate-x-8 opacity-0',
    scale: 'scale-[0.92] opacity-0',
    pop: 'scale-[0.86] rotate-2 opacity-0',
    none: 'opacity-0',
  }[direction] || 'translate-y-8 opacity-0 scale-[0.98]';

  return (
    <Component
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.34, 1.36, 0.64, 1)',
      }}
      className={`transition-all duration-700 will-change-transform motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:transform-none ${
        isVisible ? 'opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0' : hiddenTransform
      } ${className}`}
    >
      {children}
    </Component>
  );
}

export default Reveal;
