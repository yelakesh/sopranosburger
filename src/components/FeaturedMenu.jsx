import { useMenu } from '../lib/useMenu.js';
import Link from '../router/Link.jsx';
import DishGrid from './menu/DishGrid.jsx';
import Loading from './Loading.jsx';
import Toast from './Toast.jsx';

// Portada: solo las hamburguesas de autor (o la primera sección si se renombra)
export default function FeaturedMenu() {
  const { sections, error } = useMenu();
  const section = sections?.find((item) => item.name === 'Hamburguesas de Autor') ?? sections?.find((item) => item.dishes.length > 0);

  return (
    <section className="wrap flex flex-col gap-8 py-12" aria-labelledby="featured-title">
      <header className="border-b border-outline pb-6">
        <p className="eyebrow">De la brasa a tu mesa</p>
        <h2 id="featured-title" className="text-3xl md:text-4xl">{section?.name ?? 'Nuestra carta'}</h2>
      </header>

      <Toast notice={error} />
      {!sections && !error && <Loading />}
      {section && <DishGrid dishes={section.dishes} />}

      <Link to="/carta" className="btn-accent min-h-12 self-center">Ver la carta completa</Link>
    </section>
  );
}
