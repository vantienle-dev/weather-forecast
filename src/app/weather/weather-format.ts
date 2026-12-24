export type TemperatureUnit = 'celsius' | 'fahrenheit';

export function round(value: number): number {
  return Math.round(value);
}

export function temperature(celsius: number, unit: TemperatureUnit): number {
  return unit === 'fahrenheit' ? Math.round((celsius * 9) / 5 + 32) : Math.round(celsius);
}

export function unitSymbol(unit: TemperatureUnit): string {
  return unit === 'fahrenheit' ? '°F' : '°C';
}

export function countryFlag(countryCode: string): string {
  return [...countryCode.toUpperCase()]
    .map((character) => String.fromCodePoint(character.charCodeAt(0) + 127397))
    .join('');
}

export function formatHour(time: string): string {
  const hour = Number(time.slice(11, 13));
  const period = hour >= 12 ? 'PM' : 'AM';
  return `${hour % 12 || 12} ${period}`;
}

export function formatDay(date: string): string {
  const day = new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', {
    weekday: 'short',
    timeZone: 'UTC',
  });
  return date === new Date().toISOString().slice(0, 10) ? 'Today' : day;
}

export function windDirection(degrees: number): string {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return directions[Math.round(degrees / 45) % directions.length];
}

export function temperatureBarWidth(minimum: number, maximum: number): number {
  return 30 + ((maximum - minimum) / 18) * 70;
}
