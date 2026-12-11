import { useCallback, useEffect, useState } from 'react';
import { cancelReservation, fetchAllReservations, fetchRooms, updateReservation } from '../../services/reservations.js';
import { errorMessage } from '../../lib/errors.js';
import { DINNER_SLOTS, LUNCH_SLOTS, formatDate, formatTime, isPast, todayISO } from '../../lib/format.js';
import ConfirmModal from '../../components/ConfirmModal.jsx';
import FormField from '../../components/FormField.jsx';
import Loading from '../../components/Loading.jsx';
import Modal from '../../components/Modal.jsx';
import StatusBadge from '../../components/StatusBadge.jsx';
import Toast from '../../components/Toast.jsx';

const statusFilters = [
  { id: 'todas', label: 'Todas' },
  { id: 'confirmada', label: 'Confirmadas' },
  { id: 'cancelada', label: 'Canceladas' },
];

// Turno con más comensales
function peakSlot(list) {
  const totals = {};
  list.forEach((item) => {
    totals[item.time] = (totals[item.time] ?? 0) + item.guests;
  });
  const best = Object.entries(totals).sort((a, b) => b[1] - a[1])[0];
  return best ? formatTime(best[0]) : '—';
}

export default function AdminReservations() {
  const [reservations, setReservations] = useState(null);
  const [date, setDate] = useState('');
  const [roomList, setRoomList] = useState([]);
  const [status, setStatus] = useState('todas');
  const [editing, setEditing] = useState(null);
  const [editError, setEditError] = useState(null);
  const [toCancel, setToCancel] = useState(null);
  const [notice, setNotice] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(
    () =>
      fetchAllReservations()
        .then(setReservations)
        .catch((error) => setNotice({ type: 'error', text: errorMessage(error) })),
    [],
  );

  useEffect(() => {
    load();
    fetchRooms()
      .then(setRoomList)
      .catch((error) => setNotice({ type: 'error', text: errorMessage(error) }));
  }, [load]);

  const ofDate = reservations?.filter((item) => !date || item.date === date) ?? [];
  const confirmed = ofDate.filter((item) => item.status === 'confirmada');
  // Primero las próximas y al final las que ya han pasado
  const visible = ofDate
    .filter((item) => status === 'todas' || item.status === status)
    .sort((a, b) => isPast(a.date, a.time) - isPast(b.date, b.time));
  const metrics = [
    { label: 'Reservas', value: confirmed.length },
    { label: 'Comensales', value: confirmed.reduce((sum, item) => sum + item.guests, 0) },
    { label: 'Turno pico', value: peakSlot(confirmed) },
    { label: 'Canceladas', value: ofDate.length - confirmed.length },
  ];

  async function handleSave(event) {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setEditError(null);
    try {
      await updateReservation({ ...form, id: editing.id, guests: Number(form.guests), tableId: Number(form.tableId) || null });
      setEditing(null);
      setNotice({ type: 'success', text: `Reserva ${editing.code} modificada.` });
      await load();
    } catch (error) {
      setEditError({ type: 'error', text: errorMessage(error) });
    } finally {
      setBusy(false);
    }
  }

  async function handleCancel() {
    setBusy(true);
    try {
      await cancelReservation(toCancel.id);
      setNotice({ type: 'success', text: `Reserva ${toCancel.code} cancelada.` });
      await load();
    } catch (error) {
      setNotice({ type: 'error', text: errorMessage(error) });
    } finally {
      setBusy(false);
      setToCancel(null);
    }
  }

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Panel privado</p>
          <h1 className="text-3xl md:text-4xl">Gestión de reservas</h1>
        </div>
        <div className="flex flex-wrap items-end gap-2">
          <FormField label="Fecha" id="filter-date" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
          <button type="button" className="btn-ghost" onClick={() => setDate('')}>Todas las fechas</button>
        </div>
      </header>

      <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="card p-4">
            <dt className="field-label">{metric.label}</dt>
            <dd className="font-display text-3xl">{metric.value}</dd>
          </div>
        ))}
      </dl>

      <Toast notice={notice} onClose={() => setNotice(null)} />

      <section className="card flex flex-col gap-4 p-4" aria-labelledby="list-title">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="list-title" className="text-2xl">Listado de reservas</h2>
          <div role="group" aria-label="Filtrar por estado" className="flex flex-wrap gap-2">
            {statusFilters.map((filter) => (
              <button key={filter.id} type="button" className="chip" aria-pressed={status === filter.id} onClick={() => setStatus(filter.id)}>
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {!reservations && <Loading />}
        {reservations && visible.length === 0 && <p className="text-muted">No hay reservas con estos filtros.</p>}
        {visible.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-3xl text-left text-sm">
              <thead>
                <tr className="field-label border-b border-outline">
                  {['Código', 'Cliente', 'Fecha y hora', 'Mesa / personas', 'Estado', 'Acciones'].map((title) => (
                    <th key={title} scope="col" className="p-3">{title}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((item) => (
                  <tr key={item.id} className="border-b border-outline align-top">
                    <td className="p-3 font-mono">#{item.code}</td>
                    <td className="p-3">
                      <strong className="block">{item.profiles.full_name || 'Sin nombre'}</strong>
                      <span className="block text-muted">{item.profiles.email}</span>
                      <span className="block text-muted">{item.profiles.phone}</span>
                      {item.notes && <span className="block text-accent">Nota: {item.notes}</span>}
                    </td>
                    <td className="p-3 font-mono">{formatDate(item.date)} · {formatTime(item.time)}</td>
                    <td className="p-3">{item.restaurant_tables.name} · {item.guests} pers.</td>
                    <td className="p-3"><StatusBadge status={item.status} /></td>
                    <td className="p-3">
                      {item.status === 'confirmada' && (
                        <div className="flex gap-2">
                          <button type="button" className="btn-ghost" onClick={() => { setEditError(null); setEditing(item); }}>
                            Modificar
                          </button>
                          <button type="button" className="btn-primary" onClick={() => setToCancel(item)}>
                            Cancelar
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {editing && (
        <Modal title={`Modificar reserva ${editing.code}`} onClose={() => setEditing(null)}>
          <form className="flex flex-col gap-4" onSubmit={handleSave}>
            <FormField label="Fecha" id="edit-date" name="date" type="date" min={todayISO()} defaultValue={editing.date} required />
            <FormField label="Turno" id="edit-time" name="time" as="select" defaultValue={formatTime(editing.time)}>
              {[...LUNCH_SLOTS, ...DINNER_SLOTS].map((slot) => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </FormField>
            <FormField
              label="Tipo de mesa (reservados: viernes a domingo, cena)"
              id="edit-table"
              name="tableId"
              as="select"
              defaultValue={roomList.some((item) => item.id === editing.table_id) ? editing.table_id : ''}
            >
              <option value="">Mesa normal (se asigna sola)</option>
              {roomList.map((item) => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </FormField>
            <FormField label="Personas" id="edit-guests" name="guests" type="number" min={1} max={14} defaultValue={editing.guests} required />
            <FormField label="Notas" id="edit-notes" name="notes" maxLength={300} defaultValue={editing.notes} />
            <Toast notice={editError} />
            <button type="submit" className="btn-primary" disabled={busy}>Guardar cambios</button>
          </form>
        </Modal>
      )}

      {toCancel && (
        <ConfirmModal
          title="Cancelar reserva"
          message={`¿Quieres cancelar la reserva ${toCancel.code} de ${toCancel.profiles.full_name || toCancel.profiles.email}?`}
          confirmText="Sí, cancelar"
          busy={busy}
          onConfirm={handleCancel}
          onClose={() => setToCancel(null)}
        />
      )}
    </>
  );
}
