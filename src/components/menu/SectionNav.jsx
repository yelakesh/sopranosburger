import { useCallback, useEffect, useRef, useState } from 'react';

// Barra fija con las secciones; marca la que se está viendo.
// En escritorio los botones caben en varias líneas; en móvil se desliza con flechas.
export default function SectionNav({ sections }) {
  const [active, setActive] = useState(sections[0]?.id);
  const [edges, setEdges] = useState({ start: true, end: true });
  const listRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (entry) setActive(Number(entry.target.dataset.section));
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );
    sections.forEach((section) => observer.observe(document.getElementById(`carta-${section.id}`)));
    return () => observer.disconnect();
  }, [sections]);

  // Indica si quedan botones ocultos a cada lado
  const updateEdges = useCallback(() => {
    const list = listRef.current;
    setEdges({ start: list.scrollLeft <= 4, end: list.scrollLeft + list.clientWidth >= list.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges);
    return () => window.removeEventListener('resize', updateEdges);
  }, [updateEdges]);

  // En móvil la barra se desplaza para enseñar la sección activa
  useEffect(() => {
    const list = listRef.current;
    const link = list.querySelector('[aria-current="true"]');
    if (link && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: link.offsetLeft - (list.clientWidth - link.clientWidth) / 2, behavior: 'smooth' });
    }
  }, [active]);

  function handleClick(event, id) {
    event.preventDefault();
    document.getElementById(`carta-${id}`).scrollIntoView();
  }

  function slide(direction) {
    listRef.current.scrollBy({ left: direction * listRef.current.clientWidth * 0.7, behavior: 'smooth' });
  }

  const arrow = 'absolute top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-accent bg-lowest text-accent shadow-lg transition-opacity lg:hidden';

  return (
    <nav aria-label="Secciones de la carta" className="sticky top-20 z-30 border-b border-outline bg-lowest/95 backdrop-blur">
      <div className="wrap relative">
        <button type="button" className={`${arrow} left-2 ${edges.start ? 'pointer-events-none opacity-0' : ''}`} onClick={() => slide(-1)} aria-label="Ver secciones anteriores">
          ‹
        </button>
        <ul
          ref={listRef}
          onScroll={updateEdges}
          className={`nav-scroll flex gap-2 overflow-x-auto py-3 lg:flex-wrap lg:justify-center lg:overflow-visible ${edges.start ? '' : 'fade-start'} ${edges.end ? '' : 'fade-end'}`}
        >
          {sections.map((section) => (
            <li key={section.id} className="shrink-0">
              <a
                href={`#carta-${section.id}`}
                className="chip inline-flex items-center transition-colors hover:border-accent hover:text-text aria-[current=true]:border-crimson aria-[current=true]:bg-crimson aria-[current=true]:text-white"
                aria-current={active === section.id}
                onClick={(event) => handleClick(event, section.id)}
              >
                {section.name}
              </a>
            </li>
          ))}
        </ul>
        <button type="button" className={`${arrow} right-2 ${edges.end ? 'pointer-events-none opacity-0' : ''}`} onClick={() => slide(1)} aria-label="Ver más secciones">
          ›
        </button>
      </div>
    </nav>
  );
}
