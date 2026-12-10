create schema if not exists private;
create extension if not exists btree_gist with schema extensions;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  phone text not null default '',
  email text not null default '',
  role text not null default 'cliente' check (role in ('cliente', 'admin')),
  created_at timestamptz not null default now()
);

create table public.menu_sections (
  id bigint generated always as identity primary key,
  name text not null unique check (length(trim(name)) between 1 and 60),
  position int not null default 0
);

create table public.dishes (
  id bigint generated always as identity primary key,
  section_id bigint not null references public.menu_sections (id) on delete restrict,
  name text not null check (length(trim(name)) between 1 and 80),
  description text not null default '',
  price numeric(6, 2) not null check (price >= 0),
  tag text not null default '',
  image_url text not null default '',
  created_at timestamptz not null default now()
);
create index dishes_section_idx on public.dishes (section_id);

create table public.restaurant_tables (
  id int generated always as identity primary key,
  name text not null unique,
  zone text not null,
  min_guests int not null default 1,
  capacity int not null
);

create table public.reservations (
  id bigint generated always as identity (start with 4000) primary key,
  code text generated always as ('SB-' || id::text) stored,
  user_id uuid not null references public.profiles (id) on delete cascade,
  table_id int not null references public.restaurant_tables (id),
  date date not null,
  time time not null check (time in (
    '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00',
    '20:00', '20:30', '21:00', '21:30', '22:00', '22:30', '23:00', '23:30'
  )),
  guests int not null check (guests between 1 and 14),
  notes text not null default '' check (length(notes) <= 300),
  status text not null default 'confirmada' check (status in ('confirmada', 'cancelada')),
  created_at timestamptz not null default now(),
  -- Una mesa no puede tener dos reservas solapadas (cada una dura 90 minutos)
  constraint reservations_table_overlap exclude using gist (
    table_id with =,
    tsrange(date + time, date + time + interval '90 minutes') with &&
  ) where (status = 'confirmada'),
  -- Un cliente no puede tener dos reservas solapadas
  constraint reservations_user_overlap exclude using gist (
    user_id with =,
    tsrange(date + time, date + time + interval '90 minutes') with &&
  ) where (status = 'confirmada')
);
create index reservations_date_idx on public.reservations (date);

-- Perfil automático con rol cliente al registrarse
create function private.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name, phone, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'phone', ''),
    coalesce(new.email, '')
  );
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function private.handle_new_user();

insert into public.profiles (id, full_name, email)
select id, coalesce(raw_user_meta_data ->> 'full_name', ''), coalesce(email, '') from auth.users
on conflict (id) do nothing;

create function private.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;
grant usage on schema private to anon, authenticated;
grant execute on function private.is_admin() to anon, authenticated;

-- Seguridad
alter table public.profiles enable row level security;
alter table public.menu_sections enable row level security;
alter table public.dishes enable row level security;
alter table public.restaurant_tables enable row level security;
alter table public.reservations enable row level security;

revoke insert, update, delete, truncate on public.profiles, public.reservations, public.restaurant_tables from anon, authenticated;

create policy "perfil propio o admin" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select private.is_admin()));

create policy "carta publica" on public.menu_sections for select using (true);
create policy "admin crea secciones" on public.menu_sections for insert to authenticated with check ((select private.is_admin()));
create policy "admin edita secciones" on public.menu_sections for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin borra secciones" on public.menu_sections for delete to authenticated using ((select private.is_admin()));

create policy "platos publicos" on public.dishes for select using (true);
create policy "admin crea platos" on public.dishes for insert to authenticated with check ((select private.is_admin()));
create policy "admin edita platos" on public.dishes for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin borra platos" on public.dishes for delete to authenticated using ((select private.is_admin()));

create policy "mesas visibles" on public.restaurant_tables for select to authenticated using (true);

create policy "reservas propias o admin" on public.reservations for select to authenticated
  using (user_id = (select auth.uid()) or (select private.is_admin()));

-- Mesa libre más ajustada para una fecha, turno y número de personas
create function private.find_table(p_date date, p_time time, p_guests int, p_ignore bigint)
returns int language sql stable security definer set search_path = '' as $$
  select t.id from public.restaurant_tables t
  where p_guests between t.min_guests and t.capacity
    and not exists (
      select 1 from public.reservations r
      where r.table_id = t.id and r.status = 'confirmada' and r.id is distinct from p_ignore
        and tsrange(r.date + r.time, r.date + r.time + interval '90 minutes')
            && tsrange(p_date + p_time, p_date + p_time + interval '90 minutes')
    )
  order by t.capacity, t.id
  limit 1;
$$;

create function private.check_booking(p_date date, p_time time, p_guests int)
returns void language plpgsql set search_path = '' as $$
declare
  local_now timestamp := now() at time zone 'Europe/Madrid';
begin
  if p_date is null or p_time is null or p_time not in (
    '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00',
    '20:00', '20:30', '21:00', '21:30', '22:00', '22:30', '23:00', '23:30') then
    raise exception 'Elige una fecha y uno de los turnos disponibles.';
  end if;
  if extract(isodow from p_date) = 1 then
    raise exception 'Los lunes estamos cerrados.';
  end if;
  if p_date + p_time <= local_now then
    raise exception 'Ese turno ya ha pasado.';
  end if;
  if p_date > local_now::date + 90 then
    raise exception 'Solo se puede reservar con 90 días de antelación.';
  end if;
  if p_guests is null or p_guests not between 1 and 14 then
    raise exception 'El número de personas debe estar entre 1 y 14.';
  end if;
end $$;

create function public.get_availability(p_date date, p_guests int)
returns table (slot text, free_tables int, own_overlap boolean, is_past boolean)
language sql stable security definer set search_path = '' as $$
  select
    to_char(s.t, 'HH24:MI'),
    (select count(*)::int from public.restaurant_tables m
      where p_guests between m.min_guests and m.capacity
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

create function public.create_reservation(p_date date, p_time time, p_guests int, p_notes text default '')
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
  chosen := private.find_table(p_date, p_time, p_guests, null);
  if chosen is null then
    raise exception 'No quedan mesas libres para ese turno.';
  end if;
  insert into public.reservations (user_id, table_id, date, time, guests, notes)
  values (auth.uid(), chosen, p_date, p_time, p_guests, coalesce(trim(p_notes), ''))
  returning * into result;
  return result;
end $$;

create function public.update_reservation(p_id bigint, p_date date, p_time time, p_guests int, p_notes text)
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
  chosen := private.find_table(p_date, p_time, p_guests, p_id);
  if chosen is null then
    raise exception 'No quedan mesas libres para ese turno.';
  end if;
  update public.reservations
  set table_id = chosen, date = p_date, time = p_time, guests = p_guests, notes = coalesce(trim(p_notes), '')
  where id = p_id
  returning * into result;
  return result;
end $$;

create function public.cancel_reservation(p_id bigint)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.reservations set status = 'cancelada'
  where id = p_id and status = 'confirmada'
    and (private.is_admin() or (user_id = auth.uid() and date + time > (now() at time zone 'Europe/Madrid')));
  if not found then
    raise exception 'No se puede cancelar esta reserva.';
  end if;
end $$;

revoke execute on function public.get_availability(date, int), public.create_reservation(date, time, int, text),
  public.update_reservation(bigint, date, time, int, text), public.cancel_reservation(bigint) from public, anon;
grant execute on function public.get_availability(date, int), public.create_reservation(date, time, int, text),
  public.update_reservation(bigint, date, time, int, text), public.cancel_reservation(bigint) to authenticated;
