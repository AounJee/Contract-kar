import React, { useEffect, useRef, useState } from 'react';

/**
 * Fade-and-rise on scroll. Wraps any section/card and animates it in the first
 * time it enters the viewport. `delay` (ms) staggers siblings in a grid.
 *
 * Uses IntersectionObserver; respects prefers-reduced-motion via CSS (.reveal).
 */
const Reveal = ({ children, delay = 0, className = '', as: Tag = 'div', once = true }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(entry.target);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
