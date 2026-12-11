// Iconos propios para la cinta animada y los separadores (relleno con el color del texto)
const paths = {
  pistola: 'M2 7h16l1-1h3v4h-2l-1 1h-6l-1 1v2h-2l-1 2H8l-1 5H3l1.5-7H2z M10.5 12h1.5v1.5h-1.5z',
  caballo: 'M15 1l1.5 4c3 2 4.5 6 4 11l-.5 7H10l1-6c-2-.5-4 0-6-.5-2-.5-2.5-2.5-1.5-4L9 5.5C10.5 4 12 3.5 13.5 4z M12 7.2a1 1 0 1 0 0 2 1 1 0 1 0 0-2z M5.3 13.3a.7.7 0 1 0 0 1.4.7.7 0 1 0 0-1.4z',
  rosa: 'M7 3.5l2.5 1.5L12 1.5 14.5 5 17 3.5V7c0 2.8-2.2 4.5-5 4.5S7 9.8 7 7z M11.3 11h1.4v11h-1.4z M12.5 16c1.5-2 3.5-2.5 5-1.5-1 2-3 2.5-5 1.5z M11.5 18c-1.5-1.5-3.5-2-5-1 1 1.8 3 2.2 5 1z',
  sombrero: 'M2 16c2 2.5 18 2.5 20 0l-3-1.5c0-4-1.5-9-4-9-1 0-2 1-3 1s-2-1-3-1c-2.5 0-4 5-4 9z M5.5 13.5c3 1 10 1 13 0v-1.5c-3 1-10 1-13 0z',
  dinero: 'M9 2h6l-2 3.5h-2z M12 6.5c5 0 8.5 6.5 8.5 10.5 0 3.5-3.5 5-8.5 5s-8.5-1.5-8.5-5C3.5 13 7 6.5 12 6.5z',
  puro: 'M2 13h17v3.5H2z M14 13h1.5v3.5H14z M19.5 13H22v3.5h-2.5z M20 11.5c-1.2-1.2 0-2.3 1-3.3s0-2.2-1-3.2h1.3c1.2 1.2 1.2 2.4 0 3.6s-1 2 0 2.9z',
};

export const iconNames = Object.keys(paths);

export default function MafiaIcon({ name, className = 'size-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" fillRule="evenodd" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
