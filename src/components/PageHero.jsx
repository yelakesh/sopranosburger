// Cabecera con foto de fondo, texto animado y zoom lento
export default function PageHero({ image, eyebrow, title, text, children }) {
  return (
    <header className="relative isolate overflow-hidden border-b border-outline bg-lowest">
      <img src={image} alt="" className="hero-zoom absolute inset-0 -z-20 size-full object-cover opacity-50" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-lowest via-lowest/70 to-transparent" />
      <div className="wrap hero-stagger flex min-h-112 flex-col items-start justify-center gap-4 py-16">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl md:text-5xl">{title}</h1>
        <p className="max-w-2xl text-muted">{text}</p>
        {children && <div className="flex flex-wrap gap-3 pt-2">{children}</div>}
      </div>
    </header>
  );
}
