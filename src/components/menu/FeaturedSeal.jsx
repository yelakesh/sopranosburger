// Sello dorado del plato recomendado
export default function FeaturedSeal() {
  return (
    <span className="seal inline-flex items-center gap-2 rounded-sm bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-on-accent shadow-lg">
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
        <path d="M3 8l4.5 3.5L12 4l4.5 7.5L21 8l-2 11H5z" />
      </svg>
      Recomendación del Capo
    </span>
  );
}
