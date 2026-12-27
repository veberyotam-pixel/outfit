// Today's weather from Open-Meteo. Only the location of the chosen city is sent, nothing about you.
import { CITIES } from './data/cities.js';

// Daytime "feels like" in Israel by month, used until a city is picked or when there's no internet.
const USUAL = [13, 14, 17, 21, 25, 28, 30, 31, 29, 25, 20, 15];
const HOURS = 2 * 60 * 60 * 1000;

/** { feels, rain, known } for today. known is false when it's only the usual weather for the month. */
export function weatherFor(state, today) {
  const w = state.weather;
  if (state.city && w && w.date === today) return { feels: w.feels, rain: w.rain, known: true };
  return { feels: USUAL[Number(today.slice(5, 7)) - 1], rain: false, known: false };
}

export const needsUpdate = (state, today, now = Date.now()) =>
  !!state.city && !(state.weather && state.weather.date === today && now - state.weather.at < HOURS);

/** The part of the day still ahead: at least four hours, up to nine in the evening. */
export function readDay(hourly, today, hour) {
  const from = Math.min(Math.max(hour, 7), 18);
  const rows = hourly.time
    .map((time, i) => ({ date: time.slice(0, 10), h: Number(time.slice(11, 13)), feels: hourly.apparent_temperature[i], rain: hourly.precipitation_probability[i] }))
    .filter((r) => r.date === today && r.h >= from && r.h <= 21 && Number.isFinite(r.feels));
  if (!rows.length) return null;
  return {
    feels: Math.round((rows.reduce((sum, r) => sum + r.feels, 0) / rows.length) * 10) / 10,
    rain: rows.some((r) => (r.rain ?? 0) >= 50),
  };
}

export async function getWeather(cityId, today, now = new Date()) {
  const city = CITIES.find((c) => c.id === cityId);
  if (!city) return null;
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&hourly=apparent_temperature,precipitation_probability&timezone=Asia%2FJerusalem&forecast_days=2`;
  const answer = await fetch(url, { signal: AbortSignal.timeout(8000), referrerPolicy: 'no-referrer' });
  if (!answer.ok) return null;
  const day = readDay((await answer.json()).hourly, today, now.getHours());
  return day && { date: today, at: now.getTime(), ...day };
}
