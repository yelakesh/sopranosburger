import { formatPrice } from '../../lib/format.js';
import FeaturedSeal from './FeaturedSeal.jsx';
import Reveal from './Reveal.jsx';

// Lista compacta con línea de puntos, para bebidas y guarniciones. El recomendado va primero y destacado
export default function DishList({ dishes }) {
  const ordered = [...dishes].sort((a, b) => b.is_featured - a.is_featured);

  return (
    <ul className="grid gap-x-12 gap-y-2 lg:grid-cols-2">
      {ordered.map((dish, index) => (
        <Reveal as="li" key={dish.id} delay={(index % 2) * 120} className={dish.is_featured ? 'lg:col-span-2' : ''}>
          <article
            className={`group flex items-center gap-4 rounded-md p-3 transition-colors hover:bg-container ${
              dish.is_featured ? 'featured-glow border border-accent bg-container p-4 sm:gap-6' : ''
            }`}
          >
            {dish.image_url && (
              <img
                src={dish.image_url}
                alt={dish.name}
                loading="lazy"
                className={`shrink-0 rounded-full border-2 object-cover transition duration-300 group-hover:rotate-6 ${
                  dish.is_featured ? 'size-36 border-accent' : 'size-28 border-outline group-hover:border-accent'
                }`}
              />
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              {dish.is_featured && (
                <span>
                  <FeaturedSeal />
                </span>
              )}
              <div className="flex items-baseline gap-2">
                <h3 className={dish.is_featured ? 'text-2xl' : 'text-lg'}>{dish.name}</h3>
                <span className="min-w-4 flex-1 border-b-2 border-dotted border-outline" aria-hidden="true" />
                <span className="font-mono text-sm text-accent">{formatPrice(dish.price)}</span>
              </div>
              <p className="text-sm text-muted">{dish.description}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </ul>
  );
}
