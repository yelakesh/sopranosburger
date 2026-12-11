import Link from '../router/Link.jsx';
import Logo from './Logo.jsx';
import { contact, schedule } from '../lib/contact.js';

const pages = [
  { to: '/carta', label: 'La carta' },
  { to: '/salon-privado', label: 'Salón privado' },
  { to: '/la-famiglia', label: 'La famiglia' },
  { to: '/contacto', label: 'Contacto' },
  { to: '/reservas', label: 'Reservar mesa' },
];

const technologies = ['React', 'JavaScript', 'Tailwind CSS', 'Supabase'];

const titleClass = 'text-sm tracking-widest text-accent';

export default function Footer() {
  return (
    <footer className="bg-lowest">
      <div className="h-1 bg-gradient-to-r from-crimson via-accent to-crimson" aria-hidden="true" />

      <div className="wrap grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="flex flex-col items-start gap-4">
          <Link to="/">
            <Logo />
          </Link>
          <p className="max-w-md font-display text-xl uppercase">Una oferta que no podrás rechazar.</p>
          <p className="text-sm text-muted">Hamburguesas a la brasa y cocina italoamericana desde 1999.</p>
        </div>

        <nav aria-labelledby="footer-pages" className="flex flex-col gap-4">
          <h2 id="footer-pages" className={titleClass}>Explora</h2>
          <ul className="flex flex-col gap-2 text-sm">
            {pages.map((page) => (
              <li key={page.to}>
                <Link to={page.to} className="text-muted transition-colors hover:text-accent">
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <section aria-labelledby="footer-schedule" className="flex flex-col gap-4">
          <h2 id="footer-schedule" className={titleClass}>Horario</h2>
          <dl className="flex flex-col gap-2 text-sm">
            {schedule.map((item) => (
              <div key={item.day}>
                <dt className="text-muted">{item.day}</dt>
                <dd className="font-mono">{item.hours}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="footer-address" className="flex flex-col gap-4">
          <h2 id="footer-address" className={titleClass}>Dónde estamos</h2>
          <address className="text-sm text-muted not-italic">
            {contact.address}
            <br />
            {contact.city}
            <br />
            <a href={contact.phoneHref} className="hover:text-accent">{contact.phone}</a>
            <br />
            <a href={`mailto:${contact.email}`} className="hover:text-accent">{contact.email}</a>
          </address>
        </section>
      </div>

      <div className="border-t border-outline bg-low">
        <div className="wrap flex flex-col items-center gap-4 py-8 text-center lg:flex-row lg:justify-between lg:text-left">
          <div className="flex flex-col gap-1">
            <p>
              Diseñado y desarrollado por <strong className="text-accent">David Sampalo</strong>
            </p>
            <p className="text-xs text-muted">
              Proyecto de portfolio. Restaurante ficticio inspirado en «Los Soprano», sin actividad comercial ni
              vinculación oficial con la serie.
            </p>
          </div>
          <ul className="flex flex-wrap justify-center gap-2" aria-label="Tecnologías utilizadas">
            {technologies.map((technology) => (
              <li key={technology} className="rounded-full border border-outline px-4 py-1 font-mono text-xs text-muted">
                {technology}
              </li>
            ))}
          </ul>
        </div>
        <p className="border-t border-outline py-4 text-center text-xs text-muted">
          © {new Date().getFullYear()} David Sampalo
        </p>
      </div>
    </footer>
  );
}
