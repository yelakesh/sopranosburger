import Link from '../router/Link.jsx';

export default function NotFound() {
  return (
    <section className="wrap flex flex-col items-center gap-6 py-12 text-center">
      <h1 className="text-3xl">Página no encontrada</h1>
      <Link to="/" className="btn-primary">Volver al inicio</Link>
    </section>
  );
}
