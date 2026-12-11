import Link from '../router/Link.jsx';
import FeaturedMenu from '../components/FeaturedMenu.jsx';

export default function Home() {
  return (
    <>
      <section className="border-b border-outline bg-lowest">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-[5fr_7fr]">
          <div className="flex flex-col justify-between gap-8 px-4 py-12 md:px-8 lg:border-r lg:border-outline">
            <div className="flex flex-col items-start gap-6">
              <p className="eyebrow flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-crimson" aria-hidden="true" />
                Bada Bing Grill · Est. 1999
              </p>
              <h1 className="text-4xl xl:text-5xl">Una oferta que no podrás rechazar.</h1>
              <p className="text-muted">
                Cortes de vaca madurados 45 días a la brasa de carbón, provolone fundido al horno de leña y cócteles
                nocturnos en el corazón de Chamberí.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-2">
                <Link to="/reservas" className="btn-primary min-h-12 flex-1">
                  <svg viewBox="0 0 24 24" className="size-4.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M7 2v20M4 2v6a3 3 0 0 0 6 0V2M18 22V2c-3 2-4 5-4 10h4" />
                  </svg>
                  Reservar mesa
                </Link>
                <Link to="/carta" className="btn-accent min-h-12">Ver carta</Link>
              </div>
              <dl className="grid grid-cols-2 gap-4 border-t border-outline pt-4">
                <div className="flex flex-col-reverse gap-1">
                  <dt className="text-xs text-muted">Servicio de mediodía</dt>
                  <dd className="font-mono text-sm text-accent">13:00 – 16:00</dd>
                </div>
                <div className="flex flex-col-reverse gap-1">
                  <dt className="text-xs text-muted">Turnos de noche</dt>
                  <dd className="font-mono text-sm text-accent">20:00 – 23:30</dd>
                </div>
              </dl>
            </div>
          </div>

          <figure className="flex min-w-0 flex-col bg-container">
            <img
              src="/img/platodelcapo.jpg"
              alt="La Tony Soprano en mesa de club privado"
              className="h-72 w-full object-cover md:h-135 lg:h-auto lg:min-h-135 lg:flex-1"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-4 border-t border-outline bg-low px-4 py-4 md:px-8">
              <div className="flex flex-wrap items-center gap-4">
                <span className="rounded-sm bg-badge px-2 py-1 text-xs font-semibold uppercase tracking-wider text-on-badge">
                  Plato del Capo
                </span>
                <span className="text-lg font-semibold">La Tony Soprano — Doble Dry-Aged &amp; Capicola</span>
              </div>
              <span className="font-mono text-sm text-accent">16,50 €</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <FeaturedMenu />

      <section className="border-t border-outline bg-low">
        <div className="wrap flex flex-col items-start gap-6 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow">Acceso de clientes</p>
            <h2 className="text-3xl md:text-4xl">Asegura tu mesa para esta noche</h2>
            <p className="text-sm text-muted">Inicia sesión como cliente para elegir fecha, franja horaria y confirmar tu reserva sin solapamientos.</p>
          </div>
          <Link to="/reservas" className="btn-primary">Entrar y reservar</Link>
        </div>
      </section>
    </>
  );
}
