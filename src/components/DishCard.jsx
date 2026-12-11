import { formatPrice } from '../lib/format.js';
import FeaturedSeal from './menu/FeaturedSeal.jsx';

// Tarjeta tipo cartel: la foto ocupa todo y el texto va encima. El recomendado sale en grande
export default function DishCard({ dish }) {
  const featured = dish.is_featured;

  return (
    <article
      className={`group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-md border bg-container transition duration-300 hover:-translate-y-1 ${
        featured ? 'featured-glow min-h-112 border-accent' : 'min-h-88 border-outline hover:border-accent'
      }`}
    >
      {dish.image_url && (
        <img
          src={dish.image_url}
          alt={dish.name}
          loading="lazy"
          className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-lowest from-20% via-lowest/70 via-45% to-transparent to-75%" />

      <span className="absolute top-4 right-4 rounded-full bg-accent px-4 py-1 font-mono text-sm font-bold text-on-accent shadow-lg">
        {formatPrice(dish.price)}
      </span>
      <div className="absolute top-4 left-4 flex flex-col items-start gap-2">
        {featured && <FeaturedSeal />}
        {dish.tag && (
          <span className="rounded-sm bg-crimson px-2 py-1 text-xs font-semibold uppercase tracking-wider text-white">{dish.tag}</span>
        )}
      </div>

      <div className="flex flex-col gap-2 p-6">
        {featured && <p className="eyebrow">El plato estrella de la casa</p>}
        <h3 className={featured ? 'text-3xl md:text-4xl' : 'text-xl'}>{dish.name}</h3>
        <span className="h-0.5 w-10 bg-crimson transition-all duration-300 group-hover:w-24 group-hover:bg-accent" aria-hidden="true" />
        <p className={`text-sm text-muted ${featured ? 'max-w-2xl md:text-base' : ''}`}>{dish.description}</p>
      </div>
    </article>
  );
}
