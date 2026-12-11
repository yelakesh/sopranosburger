export const LUNCH_SLOTS = ['13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00'];
export const DINNER_SLOTS = ['20:00', '20:30', '21:00', '21:30', '22:00', '22:30', '23:00', '23:30'];

const priceFormat = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });
const dateFormat = new Intl.DateTimeFormat('es-ES', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const madridDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' });
const madridTime = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit' });

export const formatPrice = (price) => priceFormat.format(price);
export const formatDate = (isoDate) => dateFormat.format(new Date(`${isoDate}T12:00:00`));
export const formatTime = (time) => time.slice(0, 5);
export const isMonday = (isoDate) => new Date(`${isoDate}T12:00:00`).getDay() === 1;
// Los reservados abren viernes, sábado y domingo
export const isRoomDay = (isoDate) => [5, 6, 0].includes(new Date(`${isoDate}T12:00:00`).getDay());
export const todayISO = () => madridDate.format(new Date());

export function addDaysISO(isoDate, days) {
  const date = new Date(`${isoDate}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function isPast(isoDate, time) {
  return `${isoDate} ${formatTime(time)}` <= `${todayISO()} ${madridTime.format(new Date())}`;
}
