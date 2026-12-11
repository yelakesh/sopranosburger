import { useEffect, useRef, useState } from 'react';

const origins = { bottom: '', left: 'reveal-left', right: 'reveal-right', zoom: 'reveal-zoom' };

// Hace aparecer su contenido cuando entra en pantalla. delay en milisegundos
export default function Reveal({ as: Tag = 'div', delay = 0, from = 'bottom', className = '', children }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setVisible(true);
      observer.disconnect();
    }, { threshold: 0.1 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${origins[from]} ${visible ? 'reveal-visible' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
