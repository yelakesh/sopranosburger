import Link from '../router/Link.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/menu/Reveal.jsx';
import { contact, schedule } from '../lib/contact.js';

const channels = [
  { title: 'Ven a vernos', value: contact.address, detail: contact.city, icon: 'M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12zM12 11a2 2 0 1 0 0-4a2 2 0 0 0 0 4' },
  { title: 'Llámanos', value: contact.phone, detail: 'De martes a domingo', href: contact.phoneHref, icon: 'M5 3h4l2 5-2.500 2a11 11 0 0 0 5.500 5.500l2-2.500 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z' },
  { title: 'Escríbenos', value: contact.email, detail: 'Contestamos en el día', href: `mailto:${contact.email}`, icon: 'M3 6h18v12H3zM3 7l9 7 9-7' },
];

export default function Contact() {
  return (
    <>
      <PageHero
        image="/img/contacto-barra.jpg"
        eyebrow="Contacto"
        title="Pásate por el club."
        text="Estamos en pleno Chamberí. Llama, escribe o acércate: en esta casa siempre hay un sitio en la barra."
      >
        <Link to="/reservas" className="btn-primary">Reservar mesa</Link>
        <a href={contact.phoneHref} className="btn-ghost bg-lowest">Llamar ahora</a>
      </PageHero>

      <div className="wrap flex flex-col gap-8 py-12">
        <ul className="grid gap-6 md:grid-cols-3">
          {channels.map((channel, index) => (
            <Reveal as="li" key={channel.title} delay={index * 120}>
              <article className="card group flex h-full flex-col items-center gap-3 p-8 text-center transition duration-300 hover:-translate-y-1 hover:border-accent">
                <span className="flex size-14 items-center justify-center rounded-full border border-accent text-accent transition-colors group-hover:bg-crimson group-hover:text-white">
                  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d={channel.icon} />
                  </svg>
                </span>
                <h2 className="text-xl">{channel.title}</h2>
                {channel.href ? (
                  <a href={channel.href} className="font-mono text-sm break-all text-accent hover:underline">{channel.value}</a>
                ) : (
                  <p className="font-mono text-sm text-accent">{channel.value}</p>
                )}
                <p className="text-sm text-muted">{channel.detail}</p>
              </article>
            </Reveal>
          ))}
        </ul>

        <div className="grid gap-6 lg:grid-cols-[8fr_4fr]">
          <Reveal from="left" className="card overflow-hidden">
            <iframe
              title="Mapa con la ubicación de Soprano's Burger"
              src={contact.map}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-96 w-full lg:h-full lg:min-h-96"
            />
          </Reveal>
          <Reveal as="section" from="right" className="card flex flex-col gap-4 p-8">
            <h2 className="text-2xl">Horario</h2>
            <dl className="flex flex-col divide-y divide-outline">
              {schedule.map((item) => (
                <div key={item.day} className="py-4">
                  <dt className="text-sm text-muted">{item.day}</dt>
                  <dd className="font-mono text-lg text-accent">{item.hours}</dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-muted">Datos ficticios: Soprano&apos;s Burger es un proyecto de portfolio.</p>
          </Reveal>
        </div>
      </div>
    </>
  );
}
