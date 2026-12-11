-- 7 mesas normales + 3 reservados, reservados solo viernes a domingo en cena, y edición del perfil propio

alter table public.restaurant_tables add column active boolean not null default true;
update public.restaurant_tables set active = false where name in ('Mesa 08', 'Mesa 09', 'Mesa 10', 'Mesa 11');
update public.restaurant_tables set capacity = 6 where name in ('Mesa 06', 'Mesa 07');

-- La mesa automática es siempre una mesa normal
create or replace function private.find_table(p_date date, p_time time, p_guests int, p_ignore bigint)
returns int language sql stable security definer set search_path = '' as $$
  select t.id from public.restaurant_tables t
  where t.active and t.zone <> 'Reservado'
    and p_guests between t.min_guests and t.capacity
    and not exists (
      select 1 from public.reservations r
      where r.table_id = t.id and r.status = 'confirmada' and r.id is distinct from p_ignore
        and tsrange(r.date + r.time, r.date + r.time + interval '90 minutes')
            && tsrange(p_date + p_time, p_date + p_time + interval '90 minutes')
    )
  order by t.capacity, t.id
  limit 1;
$$;

-- Devuelve la mesa asignada: el reservado pedido (tras validarlo) o una mesa normal libre
create function private.assign_table(p_date date, p_time time, p_guests int, p_table_id int, p_ignore bigint)
returns int language plpgsql stable security definer set search_path = '' as $$
declare
  room public.restaurant_tables;
  chosen int;
begin
  if p_table_id is null then
    chosen := private.find_table(p_date, p_time, p_guests, p_ignore);
    if chosen is null then
      if p_guests > 6 then
        raise exception 'Para más de 6 personas elige un reservado privado.';
      end if;
      raise exception 'No quedan mesas libres para ese turno.';
    end if;
    return chosen;
  end if;

  select * into room from public.restaurant_tables where id = p_table_id and active and zone = 'Reservado';
  if not found then
    raise exception 'Ese reservado no existe.';
  end if;
  if extract(isodow from p_date) not in (5, 6, 7) or p_time < time '20:00' then
    raise exception 'Los reservados solo se pueden reservar de viernes a domingo en horario de cena.';
  end if;
  if p_guests not between room.min_guests and room.capacity then
    raise exception 'Este reservado admite de % a % personas.', room.min_guests, room.capacity;
  end if;
  if exists (
    select 1 from public.reservations r
    where r.table_id = room.id and r.status = 'confirmada' and r.id is distinct from p_ignore
      and tsrange(r.date + r.time, r.date + r.time + interval '90 minutes')
          && tsrange(p_date + p_time, p_date + p_time + interval '90 minutes')) then
    raise exception 'Ese reservado ya está ocupado en ese turno.';
  end if;
  return room.id;
end $$;

drop function public.get_availability(date, int);
drop function public.create_reservation(date, time, int, text);
drop function public.update_reservation(bigint, date, time, int, text);

create function public.get_availability(p_date date, p_guests int, p_table_id int default null)
returns table (slot text, free_tables int, own_overlap boolean, is_past boolean)
language sql stable security definer set search_path = '' as $$
  select
    to_char(s.t, 'HH24:MI'),
    (select count(*)::int from public.restaurant_tables m
      where m.active
        and p_guests between m.min_guests and m.capacity
        and case
              when p_table_id is null then m.zone <> 'Reservado'
              else m.id = p_table_id and m.zone = 'Reservado'
                and extract(isodow from p_date) in (5, 6, 7) and s.t >= time '20:00'
            end
        and not exists (
          select 1 from public.reservations r
          where r.table_id = m.id and r.status = 'confirmada'
            and tsrange(r.date + r.time, r.date + r.time + interval '90 minutes')
                && tsrange(p_date + s.t, p_date + s.t + interval '90 minutes'))),
    exists (
      select 1 from public.reservations r
      where r.user_id = auth.uid() and r.status = 'confirmada'
        and tsrange(r.date + r.time, r.date + r.time + interval '90 minutes')
            && tsrange(p_date + s.t, p_date + s.t + interval '90 minutes')),
    p_date + s.t <= (now() at time zone 'Europe/Madrid')
  from unnest(array[
    '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00',
    '20:00', '20:30', '21:00', '21:30', '22:00', '22:30', '23:00', '23:30']::time[]) as s(t)
  order by s.t;
$$;

create function public.create_reservation(p_date date, p_time time, p_guests int, p_notes text default '', p_table_id int default null)
returns public.reservations
language plpgsql security definer set search_path = '' as $$
declare
  chosen int;
  result public.reservations;
begin
  if auth.uid() is null then
    raise exception 'Inicia sesión para reservar.';
  end if;
  perform private.check_booking(p_date, p_time, p_guests);
  perform pg_advisory_xact_lock(hashtext('reservas' || p_date::text));
  if exists (
    select 1 from public.reservations r
    where r.user_id = auth.uid() and r.status = 'confirmada'
      and tsrange(r.date + r.time, r.date + r.time + interval '90 minutes')
          && tsrange(p_date + p_time, p_date + p_time + interval '90 minutes')) then
    raise exception 'Ya tienes una reserva que se solapa con ese turno.';
  end if;
  chosen := private.assign_table(p_date, p_time, p_guests, p_table_id, null);
  insert into public.reservations (user_id, table_id, date, time, guests, notes)
  values (auth.uid(), chosen, p_date, p_time, p_guests, coalesce(trim(p_notes), ''))
  returning * into result;
  return result;
end $$;

create function public.update_reservation(p_id bigint, p_date date, p_time time, p_guests int, p_notes text, p_table_id int default null)
returns public.reservations
language plpgsql security definer set search_path = '' as $$
declare
  chosen int;
  result public.reservations;
begin
  if not private.is_admin() then
    raise exception 'No tienes permiso para modificar reservas.';
  end if;
  perform private.check_booking(p_date, p_time, p_guests);
  perform pg_advisory_xact_lock(hashtext('reservas' || p_date::text));
  select * into result from public.reservations where id = p_id and status = 'confirmada';
  if not found then
    raise exception 'La reserva no existe o está cancelada.';
  end if;
  if exists (
    select 1 from public.reservations r
    where r.user_id = result.user_id and r.status = 'confirmada' and r.id <> p_id
      and tsrange(r.date + r.time, r.date + r.time + interval '90 minutes')
          && tsrange(p_date + p_time, p_date + p_time + interval '90 minutes')) then
    raise exception 'El cliente ya tiene otra reserva que se solapa con ese turno.';
  end if;
  chosen := private.assign_table(p_date, p_time, p_guests, p_table_id, p_id);
  update public.reservations
  set table_id = chosen, date = p_date, time = p_time, guests = p_guests, notes = coalesce(trim(p_notes), '')
  where id = p_id
  returning * into result;
  return result;
end $$;

-- El usuario solo puede cambiar su nombre y teléfono (nunca el rol)
create function public.update_my_profile(p_full_name text, p_phone text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then
    raise exception 'Inicia sesión para cambiar tus datos.';
  end if;
  if coalesce(length(trim(p_full_name)), 0) not between 1 and 80 then
    raise exception 'Escribe tu nombre (máximo 80 caracteres).';
  end if;
  if length(coalesce(p_phone, '')) > 20 then
    raise exception 'El teléfono es demasiado largo.';
  end if;
  update public.profiles set full_name = trim(p_full_name), phone = trim(coalesce(p_phone, '')) where id = auth.uid();
end $$;

revoke execute on function public.get_availability(date, int, int), public.create_reservation(date, time, int, text, int),
  public.update_reservation(bigint, date, time, int, text, int), public.update_my_profile(text, text) from public, anon;
grant execute on function public.get_availability(date, int, int), public.create_reservation(date, time, int, text, int),
  public.update_reservation(bigint, date, time, int, text, int), public.update_my_profile(text, text) to authenticated;
