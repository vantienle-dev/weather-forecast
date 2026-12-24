export interface City {
  name: string;
  country: string;
  countryCode: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface WeatherCondition {
  kind: 'clear' | 'partly-cloudy' | 'cloudy' | 'fog' | 'drizzle' | 'rain' | 'snow' | 'storm';
  label: string;
  icon: string;
}

export interface CurrentWeather {
  time: string;
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  isDay: boolean;
  condition: WeatherCondition;
}

export interface HourlyWeather {
  time: string;
  temperature: number;
  precipitationProbability: number;
  condition: WeatherCondition;
}

export interface DailyWeather {
  date: string;
  temperatureMin: number;
  temperatureMax: number;
  precipitationProbability: number;
  condition: WeatherCondition;
}

export interface WeatherSnapshot {
  location: City;
  current: CurrentWeather;
  hourly: HourlyWeather[];
  daily: DailyWeather[];
}
