begin;
insert into auth.users (id, email, raw_user_meta_data) values
  ('00000000-0000-0000-0000-0000000000a1', 'cliente.prueba@example.com', '{"full_name":"Cliente Prueba","role":"admin"}'),
  ('00000000-0000-0000-0000-0000000000a2', 'admin.prueba@example.com', '{}');
update public.profiles set role = 'admin' where id = '00000000-0000-0000-0000-0000000000a2';
create temp table results (n serial, test text, ok boolean, detail text);
grant all on results to authenticated;
grant usage on sequence results_n_seq to authenticated;
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a1","role":"authenticated"}', true);
do $$
declare d date := current_date + 7; r public.reservations; n int;
begin
  if extract(isodow from d) = 1 then d := d + 1; end if;
  insert into results(test, ok) select 'registro siempre como cliente', role = 'cliente' from public.profiles;
  begin update public.profiles set role = 'admin'; insert into results(test, ok) values ('cliente no se hace admin', false);
  exception when others then insert into results(test, ok, detail) values ('cliente no se hace admin', true, sqlerrm); end;
  begin insert into public.menu_sections(name) values ('x'); insert into results(test, ok) values ('cliente no edita carta', false);
  exception when others then insert into results(test, ok, detail) values ('cliente no edita carta', true, sqlerrm); end;
  r := public.create_reservation(d, '13:00', 2, '');
  insert into results(test, ok, detail) values ('crea reserva', r.status = 'confirmada', r.code);
  begin perform public.create_reservation(d, '14:00', 2, ''); insert into results(test, ok) values ('rechaza solape', false);
  exception when others then insert into results(test, ok, detail) values ('rechaza solape', true, sqlerrm); end;
  begin perform public.create_reservation(d, '17:00', 2, ''); insert into results(test, ok) values ('rechaza turno fuera de lista', false);
  exception when others then insert into results(test, ok, detail) values ('rechaza turno fuera de lista', true, sqlerrm); end;
  begin perform public.update_reservation(r.id, d, '20:00', 2, ''); insert into results(test, ok) values ('cliente no modifica', false);
  exception when others then insert into results(test, ok, detail) values ('cliente no modifica', true, sqlerrm); end;
  select count(*) into n from public.get_availability(d, 2) where own_overlap;
  insert into results(test, ok, detail) values ('marca turnos solapados', n = 3, n::text);

  perform set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a2","role":"authenticated"}', true);
  select count(*) into n from public.reservations where id = r.id;
  insert into results(test, ok) values ('admin ve reservas ajenas', n = 1);
  r := public.update_reservation(r.id, d, '20:00', 4, 'nota');
  insert into results(test, ok) values ('admin modifica', r.time = '20:00' and r.guests = 4);
  perform public.cancel_reservation(r.id);
  insert into results(test, ok) select 'admin cancela', status = 'cancelada' from public.reservations where id = r.id;
  insert into public.menu_sections(name) values ('Prueba');
  insert into results(test, ok) values ('admin edita carta', true);
end $$;
select test, ok, detail from results order by n;
rollback;
