// Teléfono publicado en Google Maps. Con código de país y sin "+" ni espacios.
export const PHONE = '56963097698';
export const PHONE_LABEL = '9 6309 7698';

export const PLACE = 'Padre Las Casas, Temuco, Araucanía';

const place = encodeURIComponent('Perfumeria V&M, Padre Las Casas');
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${place}`;
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${place}&z=17&hl=es&output=embed`;

// Lunes a sábado de 8:00 a 20:00.
const OPENS = 8;
const CLOSES = 20;

// Usa la hora de Chile aunque la visita venga desde otra zona horaria.
export function isOpen(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Santiago',
    weekday: 'short',
    hour: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date);
  const value = (type) => parts.find((part) => part.type === type).value;
  const hour = Number(value('hour'));
  return value('weekday') !== 'Sun' && hour >= OPENS && hour < CLOSES;
}
