import { DINNER_SLOTS, LUNCH_SLOTS } from '../lib/format.js';

const services = [
  { name: 'Comida', slots: LUNCH_SLOTS },
  { name: 'Cena', slots: DINNER_SLOTS },
];

function describe(info) {
  if (!info) return { text: '…', disabled: true };
  if (info.is_past) return { text: 'Pasado', disabled: true };
  if (info.own_overlap) return { text: 'Ya reservado', disabled: true };
  if (info.free_tables === 0) return { text: 'Completo', disabled: true };
  return { text: info.free_tables === 1 ? '1 mesa libre' : `${info.free_tables} mesas libres`, disabled: false };
}

export default function SlotPicker({ availability, selected, onSelect, dinnerOnly = false }) {
  const shown = dinnerOnly ? services.filter((service) => service.name === 'Cena') : services;
  return shown.map((service) => (
    <fieldset key={service.name} className="flex flex-col gap-2">
      <legend className="field-label mb-2">{service.name}</legend>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-2">
        {service.slots.map((slot) => {
          const { text, disabled } = describe(availability?.find((item) => item.slot === slot));
          return (
            <button
              key={slot}
              type="button"
              disabled={disabled}
              aria-pressed={selected === slot}
              onClick={() => onSelect(slot)}
              className="flex flex-col items-center gap-1 rounded border border-outline bg-lowest p-2 aria-pressed:border-accent aria-pressed:bg-high disabled:opacity-40"
            >
              <span className="font-mono text-sm">{slot}</span>
              <span className="text-xs text-muted">{text}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  ));
}
