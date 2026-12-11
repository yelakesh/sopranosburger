import { useEffect, useState } from 'react';

// Botón flotante que aparece al bajar por la carta
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 900);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function handleClick(event) {
    event.preventDefault();
    window.scrollTo({ top: 0 });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Volver arriba"
      className={`fixed right-4 bottom-4 z-40 flex size-12 items-center justify-center rounded-full bg-crimson text-white shadow-xl transition duration-300 hover:bg-accent hover:text-on-accent md:right-8 md:bottom-8 ${
        visible ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <path d="M6 15l6-6 6 6" />
      </svg>
    </button>
  );
}
