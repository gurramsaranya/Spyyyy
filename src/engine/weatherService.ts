import { INITIAL_WEATHER } from '../data/rajampetScenario';
import { WeatherSnapshot } from '../types/jeevansetu';

/**
 * Fetches live weather for Rajampet (14.195, 79.158) from Open-Meteo.
 * Falls back cleanly to a clearly labelled simulated weather snapshot if offline.
 */
export async function fetchRajampetWeather(severePenalty = false): Promise<WeatherSnapshot> {
  const fallback: WeatherSnapshot = {
    ...INITIAL_WEATHER,
    precipitationMm: severePenalty ? 42.5 : INITIAL_WEATHER.precipitationMm,
    windSpeedKmh: severePenalty ? 58 : INITIAL_WEATHER.windSpeedKmh,
    condition: severePenalty
      ? 'Severe Cyclonic Squall & Flash Flood Escalation (What-If)'
      : INITIAL_WEATHER.condition,
    floodRisk: severePenalty ? 'Severe' : INITIAL_WEATHER.floodRisk,
    fetchedAt: new Date().toISOString(),
  };

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=14.195&longitude=79.158&current=temperature_2m,precipitation,wind_speed_10m&timezone=Asia%2FKolkata',
      { signal: controller.signal }
    );
    clearTimeout(timer);

    if (!res.ok) {
      return fallback;
    }

    const data = await res.json();
    const cur = data?.current;
    if (!cur || typeof cur.temperature_2m !== 'number') {
      return fallback;
    }

    const precip = severePenalty ? Math.max(cur.precipitation ?? 0, 38) : (cur.precipitation ?? 0);
    const wind = severePenalty ? Math.max(cur.wind_speed_10m ?? 0, 52) : (cur.wind_speed_10m ?? 0);
    const floodRisk: WeatherSnapshot['floodRisk'] =
      severePenalty || precip >= 15
        ? 'Severe'
        : precip >= 5
        ? 'Elevated'
        : precip >= 1
        ? 'Moderate'
        : 'Low';

    return {
      location: 'Rajampet, Andhra Pradesh (14.195°N, 79.158°E)',
      temperatureC: Number(cur.temperature_2m.toFixed(1)),
      precipitationMm: Number(precip.toFixed(1)),
      windSpeedKmh: Number(wind.toFixed(1)),
      condition: severePenalty
        ? 'Severe Storm Escalation Overlay (Live Base + What-If)'
        : precip >= 10
        ? 'Heavy Rainfall'
        : precip > 0
        ? 'Light–Moderate Rain'
        : 'Overcast / Post-Flood Conditions',
      floodRisk,
      source: 'LIVE OPEN-METEO API',
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return fallback;
  }
}
