import { useActiveSection } from '../../lib/useActiveSection.js';
import { SectionDropdown, SectionLinks, scrollToId } from '../SectionList.jsx';

// Escritorio: aside fijo a la izquierda. Móvil: desplegable fijo bajo la cabecera
export default function SectionNav({ sections }) {
  const items = sections.map((section) => ({ id: `carta-${section.id}`, label: section.name }));
  const active = useActiveSection(items.map((item) => item.id).join(','));

  return (
    <>
      <SectionDropdown items={items} active={active} onSelect={scrollToId} className="sticky top-20 z-30 bg-surface py-3 lg:hidden" />
      <aside className="hidden lg:block">
        <nav aria-label="Secciones de la carta" className="card sticky top-28 max-h-[calc(100vh-13rem)] overflow-y-auto py-4">
          <p className="eyebrow mb-3 px-4">La carta</p>
          <SectionLinks items={items} active={active} onSelect={scrollToId} />
        </nav>
      </aside>
    </>
  );
}
