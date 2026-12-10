insert into public.restaurant_tables (name, zone, min_guests, capacity) values
  ('Mesa 01', 'Salón Bada Bing', 1, 2), ('Mesa 02', 'Salón Bada Bing', 1, 2),
  ('Mesa 03', 'Salón Bada Bing', 1, 2), ('Mesa 04', 'Salón Bada Bing', 1, 4),
  ('Mesa 05', 'Salón Bada Bing', 1, 4), ('Mesa 06', 'Salón Bada Bing', 1, 4),
  ('Mesa 07', 'Salón Bada Bing', 1, 4), ('Mesa 08', 'Salón Bada Bing', 1, 4),
  ('Mesa 09', 'Salón Bada Bing', 1, 4), ('Mesa 10', 'Salón Bada Bing', 3, 6),
  ('Mesa 11', 'Salón Bada Bing', 3, 6), ('Booth del Bada Bing', 'Reservado', 4, 6),
  ('La Trastienda de Satriale''s', 'Reservado', 6, 8), ('Salón Nuovo Vesuvio', 'Reservado', 9, 14);

insert into public.menu_sections (name, position) values ('Entrantes', 1), ('Hamburguesas', 2), ('Postres', 3);

insert into public.dishes (section_id, name, description, price, tag, image_url)
select s.id, d.name, d.description, d.price, d.tag, d.image_url
from (values
  ('Entrantes', 'Arancini del Padrino', 'Risotto crujiente al ragú de carrillera sobre salsa marinara de la nonna y parmigiano 24 meses.', 11.50, '', ''),
  ('Entrantes', 'Provolone de Satriale''s', 'Queso provolone fundido al horno de leña con orégano silvestre, guindilla calabresa y focaccia tostada.', 12.00, '', ''),
  ('Hamburguesas', 'La Tony Soprano', 'Doble smash de vaca madurada, capicola crujiente, provolone ahumado y alioli de pimienta negra.', 16.50, 'Especialidad', ''),
  ('Hamburguesas', 'La Paulie Gualtieri', '200 g de chuletón picado, gorgonzola dolce fundido, mantequilla de ajo asado y nueces caramelizadas.', 15.90, 'Dry-Aged', ''),
  ('Hamburguesas', 'La Carmela Vesuvio', 'Vaca vieja a la brasa, mermelada de tomate San Marzano, mozzarella fior di latte y pesto fresco.', 15.50, 'Clásica', ''),
  ('Postres', 'Cannoli del Club', 'Masa crujiente rellena al momento de ricotta dulce, pistacho de Bronte y virutas de chocolate negro.', 8.50, '', ''),
  ('Postres', 'Tiramisú Nuovo Vesuvio', 'Crema de mascarpone, espresso doble napolitano, cacao amargo y un toque de amaretto.', 8.90, '', '')
) as d(section, name, description, price, tag, image_url)
join public.menu_sections s on s.name = d.section;
