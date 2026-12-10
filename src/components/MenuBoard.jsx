import { useEffect, useState } from 'react';
import { fetchMenu } from '../services/menu.js';
import { errorMessage } from '../lib/errors.js';
import DishCard from './DishCard.jsx';
import Loading from './Loading.jsx';
import Toast from './Toast.jsx';

export default function MenuBoard() {
  const [sections, setSections] = useState(null);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('todas');

  useEffect(() => {
    fetchMenu()
      .then(setSections)
      .catch((err) => setError({ type: 'error', text: errorMessage(err) }));
  }, []);

  const visible = sections?.filter((section) => filter === 'todas' || section.id === filter) ?? [];

  return (
    <section className="wrap flex flex-col gap-8 py-12" aria-labelledby="menu-title">
      <header className="flex flex-col gap-4 border-b border-outline pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">De la brasa a tu mesa</p>
          <h2 id="menu-title" className="text-3xl md:text-4xl">La carta de Soprano&apos;s</h2>
        </div>
        {sections && (
          <div role="group" aria-label="Secciones de la carta" className="flex flex-wrap gap-2">
            <button type="button" className="chip" aria-pressed={filter === 'todas'} onClick={() => setFilter('todas')}>
              Todas
            </button>
            {sections.map((section) => (
              <button key={section.id} type="button" className="chip" aria-pressed={filter === section.id} onClick={() => setFilter(section.id)}>
                {section.name}
              </button>
            ))}
          </div>
        )}
      </header>

      <Toast notice={error} />
      {!sections && !error && <Loading />}
      {sections?.length === 0 && <p className="text-muted">Estamos preparando la carta.</p>}

      {visible.map((section, index) => {
        // Con uno o dos platos las tarjetas van en horizontal; con más, en vertical
        const horizontal = section.dishes.length <= 2;
        return (
          <section key={section.id} className={`flex flex-col gap-4 ${index > 0 ? 'border-t border-outline pt-6' : ''}`}>
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-2xl md:text-3xl">{section.name}</h3>
              <span className="font-mono text-xs text-muted">
                {String(section.dishes.length).padStart(2, '0')} {section.dishes.length === 1 ? 'plato' : 'platos'}
              </span>
            </div>
            <div className={`grid gap-6 ${horizontal ? 'lg:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
              {section.dishes.map((dish) => (
                <DishCard key={dish.id} dish={dish} horizontal={horizontal} />
              ))}
            </div>
          </section>
        );
      })}
    </section>
  );
}
