import Link from '../router/Link.jsx';
import PageHero from '../components/PageHero.jsx';
import CountUp from '../components/CountUp.jsx';
import Marquee from '../components/menu/Marquee.jsx';
import Reveal from '../components/menu/Reveal.jsx';

const facts = [
  { value: 1999, label: 'Año de inspiración' },
  { value: 7, label: 'Mesas en el salón' },
  { value: 3, label: 'Reservados privados' },
  { value: 100, suffix: '%', label: 'Vaca madurada en cámara' },
];

const chapters = [
  { year: '1999', title: 'El primer capítulo', text: 'Se estrena la serie que inspira la casa: carnicería de barrio, manteles largos y sobremesas donde se decide todo.', image: '/img/famiglia-origen.jpg' },
  { year: '2007', title: 'Fundido a negro', text: 'La serie termina, la mesa no. Las recetas italoamericanas se quedan en nuestra cocina.' },
  { year: '2019', title: 'La carnicería propia', text: 'Empezamos a madurar y picar la carne en casa, a la manera de Satriale\'s.', image: '/img/famiglia-carnicero.jpg' },
  { year: '2026', title: 'Abre el club en Chamberí', text: 'Siete mesas, tres reservados y una brasa que no se apaga hasta el último brindis.' },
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
      <PageHero
        image="/img/restaurante.jpg"
        eyebrow="Crónica de la casa · 1999 – 2026"
        title="De Nueva Jersey a tu mesa. Así manda la famiglia."
        text="Soprano's Burger nació como un homenaje nocturno a los dos templos de la serie: la carnicería de barrio donde se respeta cada corte y el restaurante de manteles largos donde se cierran los mejores acuerdos alrededor de un buen plato."
      />

      <Marquee />

      <section className="border-b border-outline bg-lowest" aria-label="La casa en cifras">
        <dl className="wrap grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
          {facts.map((fact, index) => (
            <Reveal key={fact.label} delay={index * 120} className="flex flex-col-reverse items-center gap-1 text-center">
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="font-display text-5xl text-accent">
                {fact.value === 1999 ? fact.value : <CountUp value={fact.value} suffix={fact.suffix} />}
              </dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="border-b border-outline" aria-labelledby="timeline-title">
        <div className="wrap flex flex-col gap-8 py-16">
          <Reveal as="header" className="text-center">
            <p className="eyebrow">Nuestra historia</p>
            <h2 id="timeline-title" className="text-3xl md:text-4xl">Cuatro capítulos</h2>
          </Reveal>
          <ol className="relative flex flex-col gap-12 before:absolute before:inset-y-0 before:left-2 before:w-px before:bg-linear-to-b before:from-transparent before:via-accent before:to-transparent lg:before:left-1/2">
            {chapters.map((chapter, index) => (
              <li key={chapter.year} className="relative grid pl-10 lg:grid-cols-2 lg:gap-16 lg:pl-0">
                <span className="absolute top-2 left-0 size-4 rounded-full border-2 border-accent bg-crimson lg:left-1/2 lg:-translate-x-1/2" aria-hidden="true" />
                <Reveal from={index % 2 === 0 ? 'left' : 'right'} className={`card flex flex-col overflow-hidden ${index % 2 === 0 ? '' : 'lg:col-start-2'}`}>
                  {chapter.image && <img src={chapter.image} alt="" loading="lazy" className="h-52 w-full object-cover grayscale transition duration-700 hover:grayscale-0" />}
                  <div className="flex flex-col gap-2 p-6">
                    <p className="font-display text-3xl text-accent">{chapter.year}</p>
                    <h3 className="text-xl">{chapter.title}</h3>
                    <p className="text-sm text-muted">{chapter.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-outline">
        <div className="wrap flex flex-col gap-8 py-12">
          <header className="border-b border-outline pb-4">
            <p className="eyebrow">Nuestro código</p>
            <h2 className="text-3xl md:text-4xl">Tres reglas que nunca se rompen</h2>
          </header>
          <div className="grid gap-6 md:grid-cols-3">
            {rules.map((rule, index) => (
              <Reveal key={rule.title} delay={index * 180}>
              <article className="card group flex h-full flex-col gap-3 p-8 transition duration-300 hover:-translate-y-2 hover:border-accent">
                <svg viewBox="0 0 24 24" className="size-7 text-accent" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d={rule.icon} />
                </svg>
                <h3 className="text-xl">{rule.title}</h3>
                <p className="text-sm text-muted">{rule.text}</p>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-low">
        <div className="wrap grid gap-8 py-12 lg:grid-cols-[5fr_7fr] lg:items-center">
          <Reveal as="figure" from="left" className="card overflow-hidden">
            <img
              src="/img/cocinero.jpg"
              alt="Parrilla de carbón encendida en la cocina de Soprano's Burger"
              loading="lazy"
              className="aspect-4/3 w-full object-cover"
            />
          </Reveal>
          <Reveal from="right" className="flex flex-col gap-4">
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
          </Reveal>
        </div>
      </section>
    </>
  );
}
