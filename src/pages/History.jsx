import Link from '../router/Link.jsx';

const facts = [
  { value: '1999', label: 'Año de inspiración' },
  { value: '14 MESAS', label: 'Reservados de cuero rojo' },
  { value: '100%', label: 'Vaca madurada en cámara' },
];

const rules = [
  {
    title: 'El respeto al corte',
    icon: 'M7 3c-1 1.5 1 2.5 0 4M12 3c-1 1.5 1 2.5 0 4M17 3c-1 1.5 1 2.5 0 4M4 10h16c-1 4-4 6-8 6s-7-2-8-6M8 15l-3 6M14 16l2 3M18 18a2 2 0 1 0 0 4a2 2 0 1 0 0-4',
    text: "Picamos a diario lomo bajo y aguja de vaca vieja madurada 45 días, siguiendo la disciplina de la vieja carnicería Satriale's. Sin congelados ni atajos.",
  },
  {
    title: 'Sabor italoamericano',
    icon: 'M3 4h18l-9 10zM6.5 8h11M12 14v7M7 21h10',
    text: 'Capicola crujiente, provolone fundido al horno de leña, tomate San Marzano y cannoli rellenos al momento para cerrar la noche como en North Jersey.',
  },
  {
    title: 'Mesa asegurada',
    icon: 'M12 2l8 3v6c0 5-3.5 9-8 11c-4.5-2-8-6-8-11V5zM12 7a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5M7.5 17c2.5-3 6.5-3 9 0',
    text: 'Nuestro salón funciona por turnos exactos y sin esperas en la puerta. Si estás en la lista, tu mesa te espera intacta a tu llegada.',
  },
];

export default function History() {
  return (
    <>
      <section className="border-b border-outline bg-lowest">
        <div className="wrap grid gap-8 py-12 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6">
            <p className="eyebrow">Crónica de la casa · 1999 – 2026</p>
            <h1 className="text-4xl xl:text-5xl">De Nueva Jersey a tu mesa. Así manda la famiglia.</h1>
            <p className="text-muted">
              Soprano&apos;s Burger nació como un homenaje nocturno a los dos templos de la serie: la carnicería de barrio
              donde se respeta cada corte y el restaurante de manteles largos donde se cierran los mejores acuerdos
              alrededor de un buen plato.
            </p>
            <dl className="flex flex-wrap gap-x-6 gap-y-4 border-t border-outline pt-4">
              {facts.map((fact) => (
                <div key={fact.value} className="flex flex-col-reverse">
                  <dt className="text-xs text-muted">{fact.label}</dt>
                  <dd className="font-mono text-sm text-accent">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="card overflow-hidden">
            <img
              src="/img/restaurante.jpg"
              alt="Salón principal con reservados de cuero rojo y madera oscura"
              className="h-72 w-full object-cover md:h-105"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-outline bg-low px-6 py-4">
              <span className="font-semibold">El Salón Nuovo Vesuvio</span>
              <span className="font-mono text-xs uppercase text-accent">Chamberí · Madrid</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-b border-outline">
        <div className="wrap flex flex-col gap-8 py-12">
          <header className="border-b border-outline pb-4">
            <p className="eyebrow">Nuestro código</p>
            <h2 className="text-3xl md:text-4xl">Tres reglas que nunca se rompen</h2>
          </header>
          <div className="grid gap-6 md:grid-cols-3">
            {rules.map((rule) => (
              <article key={rule.title} className="card flex flex-col gap-3 p-8">
                <svg viewBox="0 0 24 24" className="size-7 text-accent" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d={rule.icon} />
                </svg>
                <h3 className="text-xl">{rule.title}</h3>
                <p className="text-sm text-muted">{rule.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-low">
        <div className="wrap grid gap-8 py-12 lg:grid-cols-[5fr_7fr] lg:items-center">
          <figure className="card overflow-hidden">
            <img
              src="/img/cocinero.jpg"
              alt="Parrilla de carbón encendida en la cocina de Soprano's Burger"
              loading="lazy"
              className="aspect-4/3 w-full object-cover"
            />
          </figure>
          <div className="flex flex-col gap-4">
            <p className="eyebrow">En la cocina</p>
            <h2 className="text-3xl md:text-4xl">Fuego vivo y sobremesa sin prisas</h2>
            <p className="text-muted">
              Detrás de cada servicio hay un equipo obsesionado con el punto exacto de la brasa, el crujiente del pan
              brioche tostado en mantequilla de ajo y la hospitalidad clásica de la familia.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/carta" className="btn-accent">Explorar la carta</Link>
              <Link to="/reservas" className="btn-primary">Reservar mesa</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
