-- Recomendación de la casa: como mucho un plato por sección
alter table public.dishes add column is_featured boolean not null default false;

create or replace function private.single_featured_dish()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  -- Al marcar un plato se desmarca el anterior de la misma sección
  if new.is_featured then
    update public.dishes
    set is_featured = false
    where section_id = new.section_id and id <> new.id and is_featured;
  end if;
  return new;
end;
$$;

create trigger dishes_single_featured
before insert or update of is_featured, section_id on public.dishes
for each row execute function private.single_featured_dish();

-- Recomendaciones iniciales: los platos originales y, en el resto, la especialidad o el primero
update public.dishes set is_featured = true
where name in ('La Tony Soprano', 'Arancini del Padrino', 'Cannoli del Club');

update public.dishes d set is_featured = true
where d.id = (
  select x.id from public.dishes x
  where x.section_id = d.section_id
  order by (x.tag in ('Especialidad', 'La favorita')) desc, x.id
  limit 1
)
and not exists (select 1 from public.dishes f where f.section_id = d.section_id and f.is_featured);

-- En bebidas, mejor la limonada casera y el Chianti que el agua y la caña
update public.dishes set is_featured = true where name in ('Limonada de la Casa', 'Chianti de Tony');
