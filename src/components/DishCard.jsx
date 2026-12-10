import { formatPrice } from '../lib/format.js';

export default function DishCard({ dish, horizontal = false }) {
  const price = <span className="shrink-0 font-mono text-sm text-accent">{formatPrice(dish.price)}</span>;
  const photo = (className) =>
    dish.image_url && <img src={dish.image_url} alt={dish.name} loading="lazy" className={`object-cover ${className}`} />;

  if (horizontal) {
    return (
      <article className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:gap-6">
        {photo('h-52 w-full rounded sm:h-32 sm:w-40 sm:shrink-0')}
        <div className="flex flex-1 flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xl">{dish.name}</h4>
            {price}
          </div>
          <p className="text-sm text-muted">{dish.description}</p>
        </div>
      </article>
    );
  }

  return (
    <article className="card flex flex-col overflow-hidden">
      {photo('h-52 w-full')}
      <div className="flex flex-1 flex-col gap-2 p-6">
        <div className="flex items-center justify-between gap-2">
          <span className={`text-xs font-semibold uppercase tracking-wider ${dish.tag === 'Especialidad' ? 'text-accent' : 'text-muted'}`}>
            {dish.tag}
          </span>
          {price}
        </div>
        <h4 className="text-xl">{dish.name}</h4>
        <p className="text-sm text-muted">{dish.description}</p>
      </div>
    </article>
  );
}
