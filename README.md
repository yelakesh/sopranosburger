# Soprano's Burger

Aplicación web para un restaurante: carta editable, reservas online con control de disponibilidad y panel de administración. Hecha con React, Tailwind CSS y Supabase.

> **[Ver la demo](https://first-darkslateblue-peafowl-19.hostingersite.com/)**

> Proyecto de portfolio. El restaurante es ficticio (los datos de contacto y la historia son inventados) y no tiene relación con la serie *Los Soprano* ni con sus propietarios.

![Página de inicio](docs/capturas/inicio.jpg)

| La carta | Salón privado | La famiglia |
| --- | --- | --- |
| ![Carta](docs/capturas/carta.jpg) | ![Salón privado](docs/capturas/salon.jpg) | ![La famiglia](docs/capturas/famiglia.jpg) |

## Funcionalidades

**Parte pública**
- Carta por secciones, con índice lateral, platos recomendados y fotos.
- Páginas de inicio, salón privado, historia y contacto con mapa.
- Diseño responsive y animaciones al hacer scroll que respetan `prefers-reduced-motion`.

**Clientes registrados**
- Registro, inicio de sesión y recuperación de contraseña.
- Reserva de mesa en el salón o de uno de los tres reservados.
- Comprobación de disponibilidad por fecha, turno y número de personas.
- Consulta y cancelación de sus reservas, y edición de sus datos.

**Administración**
- Listado, modificación y cancelación de reservas.
- Alta, edición y borrado de platos y secciones de la carta.

## Tecnologías

- **Frontend:** React 19, Vite y Tailwind CSS 4.
- **Backend:** Supabase (PostgreSQL, Auth y Row Level Security).
- **Dependencias en producción:** solo React, React DOM y el cliente de Supabase. El enrutado, los modales, los avisos y las animaciones están implementados en el propio proyecto.

## Decisiones técnicas

- **Las reglas de negocio viven en la base de datos.** Las reservas se crean y modifican mediante funciones de PostgreSQL, así que las validaciones no se pueden saltar desde el navegador.
- **Sin reservas solapadas.** Restricciones de exclusión impiden que una mesa o un cliente tengan dos reservas a la vez, incluso con peticiones simultáneas.
- **Seguridad por filas.** Cada cliente solo ve sus reservas y solo un administrador puede editar la carta. El rol de administrador se asigna a mano.
- **Rutas protegidas** para las áreas de cliente y de administración.

### Reglas de reserva

| Regla | Valor |
| --- | --- |
| Turnos de comida | 13:00 a 16:00, cada 30 minutos |
| Turnos de cena | 20:00 a 23:30, cada 30 minutos |
| Duración de cada reserva | 90 minutos |
| Antelación máxima | 90 días |
| Día de cierre | Lunes |
| Mesas del salón | 7, de hasta 6 personas |
| Reservados | 3, de hasta 14 personas, solo cenas de viernes a domingo |

## Puesta en marcha

Necesitas Node.js 20.19 o superior (o 22.12 o superior) y un proyecto de [Supabase](https://supabase.com).

1. Clona el repositorio e instala las dependencias:

   ```bash
   git clone https://github.com/yelakesh/sopranosburger.git
   cd sopranosburger
   npm install
   ```

2. En el editor SQL de Supabase, ejecuta en orden los archivos de [`supabase/migrations`](supabase/migrations).

3. Copia `.env.example` como `.env.local` y rellena la URL y la clave pública de tu proyecto:

   ```bash
   VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
   VITE_SUPABASE_KEY=tu-clave-publica
   ```

4. Arranca el servidor de desarrollo en `http://localhost:3000`:

   ```bash
   npm run dev
   ```

### Crear un administrador

Regístrate en la web y después ejecuta en el editor SQL:

```sql
update public.profiles set role = 'admin' where email = 'tu-correo@ejemplo.com';
```

Si no quieres confirmar los registros por correo mientras pruebas, desactiva *Confirm email* en los ajustes de autenticación de Supabase.

## Estructura

```
src/
  components/   Componentes reutilizables
  context/      Estado de autenticación y del panel
  lib/          Cliente de Supabase y utilidades
  pages/        Páginas públicas y de administración
  router/       Enrutado propio y rutas protegidas
  services/     Acceso a datos
supabase/       Migraciones SQL
design/         Maquetas de referencia
```

## Autor

David Sampalo · [GitHub](https://github.com/yelakesh)