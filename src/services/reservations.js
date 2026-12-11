import { supabase } from '../lib/supabase.js';

function unwrap({ data, error }) {
  if (error) throw error;
  return data;
}

const fields = '*, restaurant_tables(name, zone), profiles(full_name, email, phone)';

// p_table_id solo se envía cuando se pide un reservado concreto
const withRoom = (params, tableId) => (tableId ? { ...params, p_table_id: tableId } : params);

export async function fetchRooms() {
  return unwrap(await supabase.from('restaurant_tables').select('id, name').eq('zone', 'Reservado'));
}

export async function fetchMyReservations(userId) {
  return unwrap(
    await supabase.from('reservations').select(fields).eq('user_id', userId).order('date').order('time'),
  );
}

export async function fetchAllReservations() {
  return unwrap(await supabase.from('reservations').select(fields).order('date').order('time'));
}

export async function fetchAvailability(date, guests, tableId) {
  return unwrap(await supabase.rpc('get_availability', withRoom({ p_date: date, p_guests: guests }, tableId)));
}

export async function createReservation({ date, time, guests, notes, tableId }) {
  const params = { p_date: date, p_time: time, p_guests: guests, p_notes: notes };
  return unwrap(await supabase.rpc('create_reservation', withRoom(params, tableId)));
}

export async function updateReservation({ id, date, time, guests, notes, tableId }) {
  const params = { p_id: id, p_date: date, p_time: time, p_guests: guests, p_notes: notes };
  return unwrap(await supabase.rpc('update_reservation', withRoom(params, tableId)));
}

export async function cancelReservation(id) {
  return unwrap(await supabase.rpc('cancel_reservation', { p_id: id }));
}
