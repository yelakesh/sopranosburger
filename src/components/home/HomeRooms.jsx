import Link from '../../router/Link.jsx';
import Reveal from '../menu/Reveal.jsx';
import { rooms } from '../../lib/rooms.js';

export default function HomeRooms() {
  return (
    <section className="wrap grid gap-8 py-16 lg:grid-cols-2 lg:items-center" aria-labelledby="home-rooms-title">
      <Reveal from="left" className="flex flex-col items-start gap-4">
        <p className="eyebrow">Viernes a domingo · cena</p>
        <h2 id="home-rooms-title" className="text-3xl md:text-4xl">Tres reservados. Cero testigos.</h2>
        <p className="text-muted">Para cuando la conversación no puede salir de la mesa. De 4 a 14 personas.</p>
        <Link to="/salon-privado" className="btn-accent">Descubrir el salón privado</Link>
      </Reveal>
      <ul className="flex flex-col gap-4">
        {rooms.map((room, index) => (
          <Reveal as="li" from="right" key={room.name} delay={index * 150}>
            <Link
              to={`/reservas?salon=${encodeURIComponent(room.name)}`}
              className="card group flex items-center gap-4 overflow-hidden pr-4 transition-all hover:translate-x-2 hover:border-accent"
            >
              <img src={room.image} alt="" loading="lazy" className="h-28 w-36 shrink-0 object-cover" />
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg uppercase">{room.title}</span>
                <span className="block text-xs text-accent">{room.min} – {room.max} personas</span>
              </span>
              <span className="text-xl text-accent" aria-hidden="true">→</span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
