import { useEffect, useState } from 'react';

// Devuelve el id de la sección que se está viendo. ids: texto separado por comas
export function useActiveSection(ids) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!ids) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (entry) setActive(entry.target.id);
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );
    ids.split(',').forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active ?? ids.split(',')[0];
}
