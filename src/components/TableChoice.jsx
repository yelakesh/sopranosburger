import { rooms } from '../lib/rooms.js';

const options = [
  { value: false, title: 'Mesa en el salón', text: 'De 1 a 6 personas · comida y cena' },
  { value: true, title: 'Reservado privado', text: 'De 4 a 14 personas · viernes a domingo, cena' },
];

const optionClass = 'flex cursor-pointer flex-col rounded-md border border-outline bg-lowest transition-colors has-checked:border-accent has-checked:bg-high has-focus-visible:outline-2 has-focus-visible:outline-accent';

// Paso 1 de la reserva: mesa normal o uno de los tres reservados
export default function TableChoice({ isPrivate, room, onChange }) {
  return (
    <div className="flex flex-col gap-4">
      <fieldset>
        <legend className="field-label mb-2">1. ¿Dónde quieres sentarte?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {options.map((option) => (
            <label key={option.title} className={`${optionClass} gap-1 p-4`}>
              <input type="radio" name="table-type" className="sr-only" checked={isPrivate === option.value} onChange={() => onChange(option.value, null)} />
              <span className="font-display text-lg uppercase">{option.title}</span>
              <span className="text-xs text-muted">{option.text}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {isPrivate && (
        <fieldset>
          <legend className="field-label mb-2">Elige tu reservado</legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {rooms.map((item) => (
              <label key={item.name} className={`${optionClass} overflow-hidden`}>
                <input type="radio" name="room" className="sr-only" checked={room?.name === item.name} onChange={() => onChange(true, item)} />
                <img src={item.image} alt="" className="h-24 w-full object-cover" />
                <span className="flex flex-col gap-1 p-3">
                  <span className="text-sm font-semibold">{item.title}</span>
                  <span className="text-xs text-accent">{item.min} – {item.max} personas</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
    </div>
  );
}
