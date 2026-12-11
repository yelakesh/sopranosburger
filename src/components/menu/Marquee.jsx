import MafiaIcon, { iconNames } from './MafiaIcons.jsx';

const phrases = ['Carne madurada 45 días', 'Brasa de carbón', 'Pan del día', 'Recetas de la nonna', 'Cócteles de la casa', 'Desde 1999'];

// Cinta roja en movimiento: frases separadas por iconos mafiosos
export default function Marquee({ reverse = false }) {
  const items = phrases.map((phrase, index) => (
    <span key={phrase} className="flex items-center gap-6 pr-6">
      {phrase}
      <MafiaIcon name={iconNames[index % iconNames.length]} className="size-6 text-accent" />
    </span>
  ));

  return (
    <div className="overflow-hidden border-y border-crimson bg-crimson py-2 text-white" aria-hidden="true">
      <div className={`marquee ${reverse ? 'marquee-reverse' : ''} flex w-max font-display text-lg uppercase tracking-widest`}>
        <div className="flex shrink-0">{items}</div>
        <div className="flex shrink-0">{items}</div>
      </div>
    </div>
  );
}
