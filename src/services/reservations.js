import { supabase } from '../lib/supabase.js';

function unwrap({ data, error }) {
  if (error) throw error;
  return data;
}

const fields = '*, restaurant_tables(name, zone), profiles(full_name, email, phone)';

export async function fetchMyReservations(userId) {
  return unwrap(
    await supabase.from('reservations').select(fields).eq('user_id', userId).order('date').order('time'),
  );
}

export async function fetchAllReservations() {
  return unwrap(await supabase.from('reservations').select(fields).order('date').order('time'));
}

export async function fetchAvailability(date, guests) {
  return unwrap(await supabase.rpc('get_availability', { p_date: date, p_guests: guests }));
}

export async function createReservation({ date, time, guests, notes }) {
  return unwrap(
    await supabase.rpc('create_reservation', { p_date: date, p_time: time, p_guests: guests, p_notes: notes }),
  );
}

export async function updateReservation({ id, date, time, guests, notes }) {
  return unwrap(
    await supabase.rpc('update_reservation', {
      p_id: id,
      p_date: date,
      p_time: time,
      p_guests: guests,
      p_notes: notes,
    }),
  );
}

export async function cancelReservation(id) {
  return unwrap(await supabase.rpc('cancel_reservation', { p_id: id }));
}
