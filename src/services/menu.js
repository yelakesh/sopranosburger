import { supabase } from '../lib/supabase.js';

function unwrap({ data, error }) {
  if (error) throw error;
  return data;
}

// Secciones ordenadas, cada una con sus platos
export async function fetchMenu() {
  return unwrap(
    await supabase
      .from('menu_sections')
      .select('*, dishes(*)')
      .order('position')
      .order('id')
      .order('is_featured', { referencedTable: 'dishes', ascending: false })
      .order('id', { referencedTable: 'dishes' }),
  );
}

// Crea el registro o lo actualiza si ya tiene id
async function save(table, { id, ...values }) {
  const query = id ? supabase.from(table).update(values).eq('id', id) : supabase.from(table).insert(values);
  // .select().single() da error si la seguridad impide el cambio
  return unwrap(await query.select().single());
}

async function remove(table, id) {
  return unwrap(await supabase.from(table).delete().eq('id', id).select().single());
}

export const saveSection = (section) => save('menu_sections', section);
export const deleteSection = (id) => remove('menu_sections', id);
export const saveDish = (dish) => save('dishes', dish);
export const deleteDish = (id) => remove('dishes', id);
