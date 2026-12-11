import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { cancelReservation, createReservation, fetchAvailability, fetchMyReservations, fetchRooms } from '../services/reservations.js';
import { errorMessage } from '../lib/errors.js';
import { addDaysISO, formatDate, formatTime, isMonday, isPast, isRoomDay, todayISO } from '../lib/format.js';
import ConfirmModal from '../components/ConfirmModal.jsx';
import FormField from '../components/FormField.jsx';
import SlotPicker from '../components/SlotPicker.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import Toast from '../components/Toast.jsx';
import TableChoice from '../components/TableChoice.jsx';
import { useRouter } from '../router/Router.jsx';
import { rooms } from '../lib/rooms.js';

function firstOpenDay() {
  const today = todayISO();
  return isMonday(today) ? addDaysISO(today, 1) : today;
}

function nextRoomDay(isoDate) {
  let day = isoDate;
  while (!isRoomDay(day)) day = addDaysISO(day, 1);
  return day;
}

export default function Reservations() {
  const { user } = useAuth();
  const { search, hash } = useRouter();
  // Desde Salón privado se llega con ?salon=nombre
  const [room, setRoom] = useState(() => rooms.find((item) => item.name === new URLSearchParams(search).get('salon')) ?? null);
  const [isPrivate, setPrivate] = useState(room !== null);
  const [roomIds, setRoomIds] = useState(null);
  const [date, setDate] = useState(() => (room ? nextRoomDay(firstOpenDay()) : firstOpenDay()));
  const [guests, setGuests] = useState(room?.min ?? 2);
  const [slot, setSlot] = useState(null);
  const [notes, setNotes] = useState('');
  const [availability, setAvailability] = useState(null);
  const [reservations, setReservations] = useState(null);
  const [notice, setNotice] = useState(null);
  const [toCancel, setToCancel] = useState(null);
  const [busy, setBusy] = useState(false);
  // Cambia tras crear o cancelar para volver a pedir los datos
  const [version, setVersion] = useState(0);

  const closed = Boolean(date) && isMonday(date);
  const wrongDay = isPrivate && Boolean(date) && !isRoomDay(date);
  const tableId = isPrivate ? roomIds?.find((item) => item.name === room?.name)?.id : null;
  // Sin reservado elegido todavía no se pueden consultar turnos
  const ready = Boolean(date) && !closed && !wrongDay && (!isPrivate || Boolean(tableId));
  const minGuests = isPrivate ? (room?.min ?? 4) : 1;
  const maxGuests = isPrivate ? (room?.max ?? 14) : 6;
  const showError = useCallback((error) => setNotice({ type: 'error', text: errorMessage(error) }), []);

  useEffect(() => {
    fetchMyReservations(user.id).then(setReservations).catch(showError);
  }, [user.id, version, showError]);

  useEffect(() => {
    fetchRooms().then(setRoomIds).catch(showError);
  }, [showError]);

  const loaded = reservations !== null;
  useEffect(() => {
    if (loaded && hash === '#mis-reservas') document.getElementById('mis-reservas').scrollIntoView();
  }, [loaded, hash]);

  useEffect(() => {
    let active = true;
    setAvailability(null);
    if (ready) {
      fetchAvailability(date, guests, tableId)
        .then((data) => active && setAvailability(data))
        .catch((error) => active && showError(error));
    }
    // Se ignoran las respuestas de una fecha que ya no está seleccionada
    return () => {
      active = false;
    };
  }, [ready, date, guests, tableId, version, showError]);

  function chooseTable(privateRoom, selectedRoom) {
    setPrivate(privateRoom);
    setRoom(selectedRoom);
    setSlot(null);
    const min = selectedRoom?.min ?? (privateRoom ? 4 : 1);
    const max = selectedRoom?.max ?? (privateRoom ? 14 : 6);
    setGuests((value) => Math.min(Math.max(value, min), max));
    if (privateRoom && date && !isRoomDay(date)) setDate(nextRoomDay(date));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!slot) {
      setNotice({ type: 'error', text: 'Elige un turno.' });
      return;
    }
    setBusy(true);
    try {
      const created = await createReservation({ date, time: slot, guests, notes, tableId });
      setNotice({ type: 'success', text: `Reserva ${created.code} confirmada para el ${formatDate(date)} a las ${slot}.` });
      setSlot(null);
      setNotes('');
    } catch (error) {
      showError(error);
    } finally {
      setBusy(false);
      setVersion((value) => value + 1);
    }
  }

  async function handleCancel() {
    setBusy(true);
    try {
      await cancelReservation(toCancel.id);
      setNotice({ type: 'success', text: `Reserva ${toCancel.code} cancelada.` });
    } catch (error) {
      showError(error);
    } finally {
      setBusy(false);
      setToCancel(null);
      setVersion((value) => value + 1);
    }
  }

  const activeCount = reservations?.filter((item) => item.status === 'confirmada' && !isPast(item.date, item.time)).length ?? 0;

  return (
    <div className="wrap flex flex-col gap-8 py-8">
      <header>
        <p className="eyebrow">Zona de clientes</p>
        <h1 className="text-3xl md:text-4xl">Reserva tu mesa en el salón</h1>
      </header>

      <Toast notice={notice} onClose={() => setNotice(null)} />

      <div className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-start">
        <section className="card flex flex-col gap-6 p-4 md:p-6" aria-labelledby="new-title">
          <h2 id="new-title" className="text-2xl">Nueva reserva</h2>
          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
            <TableChoice isPrivate={isPrivate} room={room} onChange={chooseTable} />

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                label="2. Fecha"
                id="date"
                type="date"
                min={todayISO()}
                max={addDaysISO(todayISO(), 90)}
                value={date}
                onChange={(event) => {
                  setDate(event.target.value);
                  setSlot(null);
                }}
                required
              />
              <FormField
                label="3. Número de personas"
                id="guests"
                as="select"
                value={guests}
                onChange={(event) => {
                  setGuests(Number(event.target.value));
                  setSlot(null);
                }}
              >
                {Array.from({ length: maxGuests - minGuests + 1 }, (_, index) => index + minGuests).map((number) => (
                  <option key={number} value={number}>
                    {number} {number === 1 ? 'persona' : 'personas'}
                  </option>
                ))}
              </FormField>
            </div>

            <div className="flex flex-col gap-4">
              <p className="field-label">4. Turno · la mesa es tuya durante 90 minutos</p>
              {isPrivate && !room ? (
                <p className="text-sm text-muted">Elige primero uno de los tres reservados.</p>
              ) : wrongDay ? (
                <div className="flex flex-col items-start gap-3">
                  <Toast notice={{ type: 'error', text: 'Los reservados solo abren viernes, sábado y domingo en horario de cena.' }} />
                  <button type="button" className="btn-accent" onClick={() => { setDate(nextRoomDay(date)); setSlot(null); }}>
                    Ir al siguiente día disponible
                  </button>
                </div>
              ) : closed ? (
                <Toast notice={{ type: 'error', text: 'Los lunes estamos cerrados. Elige otro día.' }} />
              ) : (
                <SlotPicker availability={availability} selected={slot} onSelect={setSlot} dinnerOnly={isPrivate} />
              )}
            </div>

            <FormField
              label="Notas para el salón (opcional)"
              id="notes"
              maxLength={300}
              placeholder="Ej. alergias o preferencia de mesa"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
            />
            <button type="submit" className="btn-primary" disabled={busy || !ready || !slot}>
              Confirmar reserva
            </button>
          </form>
        </section>

        <aside id="mis-reservas" className="flex scroll-mt-28 flex-col gap-4" aria-labelledby="list-title">
          <div className="flex items-center justify-between gap-4">
            <h2 id="list-title" className="text-2xl">Tus reservas</h2>
            <span className="font-mono text-xs text-muted">{activeCount} activas</span>
          </div>
          {reservations?.length === 0 && <p className="text-muted">Todavía no tienes reservas.</p>}
          <ul className="flex flex-col gap-4">
            {reservations?.map((item) => (
              <li key={item.id} className="card flex flex-col gap-2 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-sm">{formatDate(item.date)} · {formatTime(item.time)}</span>
                  <StatusBadge status={item.status} />
                </div>
                <p className="font-semibold">{item.restaurant_tables.name} — {item.restaurant_tables.zone}</p>
                <p className="text-sm text-muted">{item.guests} pers. · Código #{item.code}</p>
                {item.status === 'confirmada' && !isPast(item.date, item.time) && (
                  <button type="button" className="btn-ghost self-start" onClick={() => setToCancel(item)}>
                    Cancelar reserva
                  </button>
                )}
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {toCancel && (
        <ConfirmModal
          title="Cancelar reserva"
          message={`¿Quieres cancelar la reserva ${toCancel.code} del ${formatDate(toCancel.date)} a las ${formatTime(toCancel.time)}?`}
          confirmText="Sí, cancelar"
          busy={busy}
          onConfirm={handleCancel}
          onClose={() => setToCancel(null)}
        />
      )}
    </div>
  );
}
