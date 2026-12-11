import { formatPrice } from '../../lib/format.js';

// Bloque de una sección del panel: cabecera con sus acciones y lista de platos
export default function MenuSection({ section, onAddDish, onEditDish, onDeleteDish, onEdit, onDelete }) {
  const titleId = `section-${section.id}-title`;
  const count = section.dishes.length;

  return (
    <section id={`section-${section.id}`} className="card scroll-mt-20 lg:scroll-mt-4" aria-labelledby={titleId}>
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-outline p-4">
        <div>
          <h2 id={titleId} className="text-2xl">{section.name}</h2>
          <p className="font-mono text-xs text-muted">
            Orden {section.position} · {count} {count === 1 ? 'plato' : 'platos'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn-primary" onClick={onAddDish}>+ Añadir plato aquí</button>
          <button type="button" className="btn-ghost" onClick={onEdit}>Editar sección</button>
          <button type="button" className="btn-ghost" onClick={onDelete}>Eliminar sección</button>
        </div>
      </header>

      {count === 0 && <p className="p-4 text-sm text-muted">Esta sección todavía no tiene platos.</p>}

      <ul className="divide-y divide-outline">
        {section.dishes.map((dish) => (
          <li key={dish.id} className={`flex flex-wrap items-center gap-4 p-4 ${dish.is_featured ? 'bg-badge/30' : ''}`}>
            {dish.image_url ? (
              <img src={dish.image_url} alt={`Foto de ${dish.name}`} loading="lazy" className="size-20 shrink-0 rounded object-cover" />
            ) : (
              <span className="flex size-20 shrink-0 items-center justify-center rounded border border-dashed border-outline text-center text-xs text-muted">
                Sin foto
              </span>
            )}
            <div className="min-w-0 flex-1 basis-56">
              <h3 className="text-lg">{dish.name}</h3>
              <p className="text-sm text-muted">{dish.description}</p>
              {dish.is_featured && (
                <p className="mb-1 inline-block rounded-sm bg-accent px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-on-accent">★ Recomendación</p>
              )}
              {dish.tag && <p className="text-xs font-semibold uppercase tracking-wider text-accent">{dish.tag}</p>}
            </div>
            <span className="font-mono text-sm">{formatPrice(dish.price)}</span>
            <div className="flex gap-2">
              <button type="button" className="btn-ghost" onClick={() => onEditDish(dish)}>Editar</button>
              <button type="button" className="btn-ghost" onClick={() => onDeleteDish(dish)}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
