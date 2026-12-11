import DishCard from '../DishCard.jsx';
import Reveal from './Reveal.jsx';

// Columnas (de 6) que ocupa cada tarjeta para que la última fila quede completa
function lgSpans(total) {
  if (total === 1) return [6];
  const wide = total % 3 === 1 ? 4 : total % 3 === 2 ? 2 : 0;
  return Array.from({ length: total }, (_, index) => (index < wide ? 'lg:col-span-3' : 'lg:col-span-2'));
}

export default function DishGrid({ dishes }) {
  // El plato recomendado abre la sección a todo lo ancho
  const featured = dishes.find((dish) => dish.is_featured);
  const rest = dishes.filter((dish) => dish !== featured);
  const spans = lgSpans(rest.length).map((span) => (span === 6 ? 'lg:col-span-6' : span));

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
      {featured && (
        <Reveal as="li" className="sm:col-span-2 lg:col-span-6">
          <DishCard dish={featured} />
        </Reveal>
      )}
      {rest.map((dish, index) => {
        const tabletWide = rest.length % 2 === 1 && index === 0 ? 'sm:col-span-2' : '';
        return (
          <Reveal as="li" key={dish.id} delay={(index % 3) * 120} className={`${tabletWide} ${spans[index]}`}>
            <DishCard dish={dish} />
          </Reveal>
        );
      })}
    </ul>
  );
}
