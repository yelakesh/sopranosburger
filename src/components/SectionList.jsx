import { useState } from 'react';

// Lista de enlaces a las secciones de la carta (aside de escritorio)
export function SectionLinks({ items, active, onSelect }) {
  function handleClick(event, id) {
    event.preventDefault();
    onSelect(id);
  }

  return (
    <ul className="flex flex-col gap-1">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className="flex min-h-10 items-center justify-between gap-3 border-l-2 border-outline px-4 text-xs font-semibold uppercase tracking-wider text-muted transition-all hover:border-accent hover:pl-6 hover:text-accent aria-[current=true]:border-crimson aria-[current=true]:bg-high aria-[current=true]:pl-6 aria-[current=true]:text-text"
            aria-current={active === item.id}
            onClick={(event) => handleClick(event, item.id)}
          >
            {item.label}
            {item.count !== undefined && <span className="font-mono text-muted">{item.count}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}

// Desplegable de secciones para pantallas estrechas
export function SectionDropdown({ items, active, onSelect, className = '' }) {
  const [open, setOpen] = useState(false);
  const current = items.find((item) => item.id === active);

  return (
    <div className={className}>
      <button type="button" className="btn-ghost w-full justify-between" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>Secciones{current ? ` · ${current.label}` : ''}</span>
        <span className={`text-accent transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true">▾</span>
      </button>
      {open && (
        <div className="menu-pop card mt-2 max-h-[60vh] overflow-y-auto p-2 shadow-2xl">
          <SectionLinks
            items={items}
            active={active}
            onSelect={(id) => {
              setOpen(false);
              onSelect(id);
            }}
          />
        </div>
      )}
    </div>
  );
}

export const scrollToId = (id) => document.getElementById(id).scrollIntoView();
