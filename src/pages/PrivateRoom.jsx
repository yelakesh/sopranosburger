import Link from '../router/Link.jsx';

const rooms = [
  {
    name: 'El Booth del Bada Bing',
    size: '4 – 6 personas',
    badge: 'Booth VIP',
    text: 'Sofá semicircular de cuero rojo en esquina, luz tenue de latón y acceso prioritario a la coctelería clásica.',
    times: '20:30 / 22:30',
  },
  {
    name: "La Trastienda de Satriale's",
    size: '6 – 8 personas',
    badge: 'Más solicitado',
    text: 'Mesa imperial de nogal aislada por cortina de terciopelo burdeos. Ideal para cerrar tratos o cenas íntimas.',
    times: '14:00 / 21:30',
  },
  {
    name: 'Salón Nuovo Vesuvio',
    size: '10 – 14 personas',
    badge: 'Salón cerrado',
    text: 'Comedor privado completo con camarero exclusivo, música ambiental a medida y opción de menú cerrado.',
    times: 'Mediodía y noche',
  },
];

const groupMenus = [
  {
    name: 'Menú La Famiglia',
    price: '38,00 €',
    items: [
      'Entrantes al centro: Arancini del Padrino y Provolone al horno',
      'Principal: hamburguesa de autor a elegir con patatas trufadas',
      'Postre: Cannoli del Club o Tiramisú Nuovo Vesuvio',
      '2 bebidas por comensal y café espresso',
    ],
  },
  {
    name: 'Menú El Padrino',
    price: '48,00 €',
    items: [
      'Degustación completa de entrantes + tabla de embutidos italianos',
      'Principal: La Tony Soprano Doble Dry-Aged o corte especial de la semana',
      'Postre a elegir y copa de bienvenida Negroni o Amaretto Sour',
      'Barra libre de vino Sangiovese durante la cena',
    ],
    featured: true,
  },
];

// Tarjeta con borde amarillo y botón rojo al pasar el ratón
const hoverCard =
  'card group flex flex-col border-2 transition-colors hover:border-accent';
const hoverButton =
  'btn-ghost mt-auto transition-colors group-hover:border-crimson group-hover:bg-crimson group-hover:text-white';

export default function PrivateRoom() {
  return (
    <>
      <section className="border-b border-outline bg-lowest">
        <div className="wrap grid gap-8 py-12 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col items-start gap-6">
            <p className="eyebrow">Reservados VIP · Puerta cerrada</p>
            <h1 className="text-4xl xl:text-5xl">El reservado del Capo. Cenas sin testigos.</h1>
            <p className="text-muted">
              Tres espacios privados tras cortinas de terciopelo para cenas de grupo, celebraciones o reuniones
              discretas. Servicio directo de parrilla y barra clásica.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/reservas" className="btn-primary">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="4" y="11" width="16" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
                Solicitar reservado
              </Link>
              <a href="#menus-grupo" className="btn-accent">Ver menús de grupo</a>
            </div>
          </div>
          <figure className="card overflow-hidden">
            <img
              src="/img/trastienda.jpg"
              alt="Mesa privada en el reservado VIP de Soprano's Burger"
              className="h-72 w-full object-cover md:h-105"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-outline bg-low px-6 py-4">
              <span className="font-semibold">La Trastienda de Satriale&apos;s</span>
              <span className="font-mono text-xs text-accent">Hasta 14 comensales</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-b border-outline">
        <div className="wrap flex flex-col gap-8 py-12">
          <header className="flex flex-col gap-2 border-b border-outline pb-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Nuestros espacios</p>
              <h2 className="text-3xl md:text-4xl">Elige tu mesa privada</h2>
            </div>
            <p className="text-sm text-muted">Reserva directa con tu cuenta de cliente</p>
          </header>
          <div className="grid gap-6 md:grid-cols-3">
            {rooms.map((room) => (
              <article key={room.name} className={`${hoverCard} gap-4 p-6 border-outline`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-sm bg-badge px-2 py-1 text-xs font-semibold uppercase tracking-wider text-on-badge transition-colors group-hover:bg-crimson group-hover:text-white">
                    {room.size}
                  </span>
                  <span className="font-mono text-xs text-accent">{room.badge}</span>
                </div>
                <h3 className="text-2xl">{room.name}</h3>
                <p className="text-sm text-muted">{room.text}</p>
                <p className="mt-auto border-t border-outline pt-4 font-mono text-xs text-muted">Turnos: {room.times} H</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="menus-grupo" className="bg-low">
        <div className="wrap flex flex-col gap-8 py-12">
          <header>
            <p className="eyebrow">Gastronomía para grupos</p>
            <h2 className="text-3xl md:text-4xl">Menús de la casa</h2>
          </header>
          <div className="grid gap-6 md:grid-cols-2">
            {groupMenus.map((menu) => (
              <article key={menu.name} className={`${hoverCard} gap-6 p-8 ${menu.featured ? 'border-accent' : 'border-outline'}`}>
                <div className="flex items-baseline justify-between gap-4 border-b border-outline pb-4">
                  <h3 className="text-2xl">{menu.name}</h3>
                  <span className="font-mono text-xl text-accent">
                    {menu.price} <span className="text-sm text-muted">/ pers.</span>
                  </span>
                </div>
                <ul className="flex flex-col gap-2 text-sm text-muted">
                  {menu.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
                <Link to="/reservas" className={hoverButton}>
                  Reservar con {menu.name}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
