import Link from '../../router/Link.jsx';
import Reveal from '../menu/Reveal.jsx';

const moments = [
  { title: 'La brasa', image: '/img/inicio-chef.jpg', text: 'Cada pieza se marca al carbón y se emplata al momento.', to: '/la-famiglia', link: 'Conoce la famiglia' },
  { title: 'La barra', image: '/img/inicio-copa.jpg', text: 'Vinos italianos, cerveza fría y cócteles de los de antes.', to: '/carta', link: 'Ver la carta' },
  { title: 'La celebración', image: '/img/inicio-brindis.jpg', text: 'Cumpleaños, cierres de trato y brindis hasta tarde.', to: '/salon-privado', link: 'Ver reservados' },
];

export default function HomeExperience() {
  return (
    <section className="border-t border-outline" aria-labelledby="experience-title">
      <div className="wrap flex flex-col gap-8 py-16">
        <Reveal as="header" className="text-center">
          <p className="eyebrow">Una noche en Soprano&apos;s</p>
          <h2 id="experience-title" className="text-3xl md:text-4xl">Se viene a comer. Se queda a vivirlo.</h2>
        </Reveal>
        <ul className="grid gap-6 md:grid-cols-3">
          {moments.map((moment, index) => (
            <Reveal as="li" key={moment.title} delay={index * 180}>
              <article className="group relative isolate flex h-112 flex-col justify-end gap-2 overflow-hidden rounded-md border border-outline p-6 transition-colors hover:border-accent">
                <img src={moment.image} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-lowest via-lowest/60 to-transparent" />
                <h3 className="text-2xl">{moment.title}</h3>
                <p className="text-sm text-muted">{moment.text}</p>
                <Link to={moment.to} className="text-sm font-semibold uppercase tracking-wider text-accent">
                  {moment.link} <span className="inline-block transition-transform group-hover:translate-x-2" aria-hidden="true">→</span>
                </Link>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
