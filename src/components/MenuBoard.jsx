import { useMemo } from 'react';
import { useMenu } from '../lib/useMenu.js';
import DishGrid from './menu/DishGrid.jsx';
import DishList from './menu/DishList.jsx';
import Reveal from './menu/Reveal.jsx';
import SectionNav from './menu/SectionNav.jsx';
import Marquee from './menu/Marquee.jsx';
import BackToTop from './menu/BackToTop.jsx';
import MafiaIcon, { iconNames } from './menu/MafiaIcons.jsx';
import Loading from './Loading.jsx';
import Toast from './Toast.jsx';

const taglines = {
  Entrantes: 'Para abrir boca mientras se habla de negocios',
  Ensaladas: 'Lo fresco de la huerta de Jersey',
  'Hamburguesas de Autor': 'Las ofertas que no podrás rechazar',
  'Hamburguesas Clásicas': 'Las de toda la vida, como mandan los cánones',
  'Pollo y Veggie': 'Para quien juega en otro bando',
  'Pastas de la Nonna': 'Recetas que no salen de la familia',
  Guarniciones: 'Ningún capo come solo',
  'Menú Bambini': 'Para los más pequeños de la famiglia',
  Postres: 'Deja la pistola, coge los cannoli',
  Bebidas: 'Para brindar sin perder la cabeza',
  'Cervezas y Vinos': 'Salute!',
};

// Las secciones baratas (bebidas, guarniciones) se muestran como lista
function isList(dishes) {
  const prices = dishes.map((dish) => dish.price).sort((a, b) => a - b);
  return prices[Math.floor(prices.length / 2)] < 6;
}

export default function MenuBoard() {
  const { sections, error } = useMenu();
  const filled = useMemo(() => sections?.filter((section) => section.dishes.length > 0) ?? [], [sections]);

  return (
    <>
      <header className="relative isolate overflow-hidden bg-lowest">
        <img src="/img/carta-hero.jpg" alt="" className="hero-zoom absolute inset-0 -z-20 size-full object-cover object-[70%_center] opacity-55" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-lowest/90 via-lowest/50 to-lowest/20" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-surface to-transparent to-40%" />
        <div className="wrap hero-enter flex flex-col items-center gap-3 py-14 text-center md:py-16">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            De la brasa a tu mesa
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
          </p>
          <h1 className="text-5xl md:text-[7.2rem] md:leading-none">
            La <span className="text-accent">carta</span>
          </h1>
          <p className="max-w-md text-muted">Cocina de familia, fuego de carbón y raciones que no admiten discusión.</p>
        </div>
      </header>

      <Marquee />

      <div className="wrap py-6 lg:grid lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-8 lg:py-12">
        {filled.length > 0 && <SectionNav sections={filled} />}
        <div className={filled.length > 0 ? 'pt-6 lg:pt-0' : 'lg:col-span-2'}>
        <Toast notice={error} />
        {!sections && !error && <Loading />}
        {sections && filled.length === 0 && <p className="text-muted">Estamos preparando la carta.</p>}

        <div className="flex flex-col gap-16">
          {filled.map((section, index) => (
            <section
              key={section.id}
              id={`carta-${section.id}`}
              className="flex scroll-mt-40 lg:scroll-mt-28 flex-col gap-8"
              aria-labelledby={`title-${section.id}`}
            >
              {index > 0 && (
                <div className="flex items-center gap-4 text-outline-strong" aria-hidden="true">
                  <span className="h-px flex-1 bg-outline" />
                  <MafiaIcon name={iconNames[index % iconNames.length]} className="size-7" />
                  <span className="h-px flex-1 bg-outline" />
                </div>
              )}
              <Reveal as="header" className="flex flex-col items-center gap-3 text-center">
                <h2 id={`title-${section.id}`} className="flex w-full items-center gap-4 text-3xl md:text-4xl">
                  <span className="h-px flex-1 bg-linear-to-r from-transparent to-accent" aria-hidden="true" />
                  {section.name}
                  <span className="h-px flex-1 bg-linear-to-l from-transparent to-accent" aria-hidden="true" />
                </h2>
                {taglines[section.name] && <p className="text-muted italic">{taglines[section.name]}</p>}
              </Reveal>
              {isList(section.dishes) ? <DishList dishes={section.dishes} /> : <DishGrid dishes={section.dishes} />}
            </section>
          ))}
        </div>
        </div>
      </div>
      <BackToTop />
    </>
  );
}
