-- El proyecto no concede permisos automáticos: se dan solo los necesarios (RLS filtra las filas)
grant usage on schema public to anon, authenticated;
grant select on public.menu_sections, public.dishes to anon;
grant select, insert, update, delete on public.menu_sections, public.dishes to authenticated;
grant select on public.profiles, public.reservations, public.restaurant_tables to authenticated;
