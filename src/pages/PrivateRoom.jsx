import Link from '../router/Link.jsx';
import PageHero from '../components/PageHero.jsx';
import Marquee from '../components/menu/Marquee.jsx';
import Reveal from '../components/menu/Reveal.jsx';
import { rooms } from '../lib/rooms.js';

const steps = [
  { title: 'Elige reservado', text: 'Según cuántos seáis: Booth, Trastienda o el Salón Nuovo Vesuvio.' },
  { title: 'Fecha y turno', text: 'Viernes, sábado o domingo, en cualquier turno de cena.' },
  { title: 'Confirmado', text: 'Recibes tu código al momento. Puedes cancelarlo desde «Mis reservas».' },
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

function showMenus(event) {
  event.preventDefault();
  document.getElementById('menus-grupo').scrollIntoView();
}

export default function PrivateRoom() {
  return (
    <>
      <PageHero
        image="/img/trastienda.jpg"
        eyebrow="Reservados VIP · Puerta cerrada"
        title="El reservado del Capo. Cenas sin testigos."
        text="Tres espacios privados tras cortinas de terciopelo para cenas de grupo, celebraciones o reuniones discretas. De viernes a domingo, en horario de cena."
      >
        <Link to="/reservas?salon=Booth%20del%20Bada%20Bing" className="btn-primary">Solicitar reservado</Link>
        <a href="#menus-grupo" className="btn-accent" onClick={showMenus}>Ver menús de grupo</a>
      </PageHero>

      <Marquee />

      <section className="border-b border-outline">
        <div className="wrap flex flex-col gap-8 py-16">
          <Reveal as="header" className="text-center">
            <p className="eyebrow">Nuestros espacios</p>
            <h2 className="text-3xl md:text-4xl">Elige tu mesa privada</h2>
          </Reveal>
          <ul className="grid gap-6 md:grid-cols-3">
            {rooms.map((room, index) => (
              <Reveal as="li" key={room.name} delay={index * 180}>
                <article className={`${hoverCard} h-full overflow-hidden border-outline`}>
                  <div className="overflow-hidden">
                    <img src={room.image} alt={room.title} loading="lazy" className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-sm bg-badge px-2 py-1 text-xs font-semibold uppercase tracking-wider text-on-badge transition-colors group-hover:bg-crimson group-hover:text-white">
                        {room.min} – {room.max} personas
                      </span>
                      <span className="font-mono text-xs text-accent">{room.badge}</span>
                    </div>
                    <h3 className="text-2xl">{room.title}</h3>
                    <p className="text-sm text-muted">{room.text}</p>
                    <p className="mt-auto border-t border-outline pt-4 font-mono text-xs text-muted">Vie – Dom · 20:00 – 23:30</p>
                    <Link to={`/reservas?salon=${encodeURIComponent(room.name)}`} className={hoverButton}>
                      Reservar este salón
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-outline bg-lowest" aria-labelledby="steps-title">
        <div className="wrap flex flex-col gap-8 py-16">
          <h2 id="steps-title" className="text-center text-3xl md:text-4xl">Cómo reservar</h2>
          <ol className="grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal as="li" from="zoom" key={step.title} delay={index * 220} className="flex flex-col items-center gap-3 text-center">
                <span className="flex size-16 items-center justify-center rounded-full border-2 border-accent font-display text-2xl text-accent" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="text-xl">{step.title}</h3>
                <p className="max-w-md text-sm text-muted">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="menus-grupo" className="scroll-mt-20 bg-low">
        <div className="wrap flex flex-col gap-8 py-12">
          <header>
            <p className="eyebrow">Gastronomía para grupos</p>
            <h2 className="text-3xl md:text-4xl">Menús de la casa</h2>
          </header>
          <div className="grid gap-6 md:grid-cols-2">
            {groupMenus.map((menu, index) => (
              <Reveal key={menu.name} from={index === 0 ? 'left' : 'right'}>
              <article className={`${hoverCard} h-full gap-6 p-8 ${menu.featured ? 'border-accent' : 'border-outline'}`}>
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
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
