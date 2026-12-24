import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { WeatherSource } from './weather-source';
import {
  City,
  CurrentWeather,
  DailyWeather,
  HourlyWeather,
  WeatherCondition,
  WeatherSnapshot,
} from './weather.models';

interface OpenMeteoForecastResponse {
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    is_day: number;
    weather_code: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
    precipitation_probability: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: number[];
  };
}

interface OpenMeteoGeocodingResponse {
  results?: {
    name: string;
    country?: string;
    country_code?: string;
    latitude: number;
    longitude: number;
    timezone?: string;
  }[];
}

@Injectable()
export class OpenMeteoWeatherSource implements WeatherSource {
  private readonly http = inject(HttpClient);
  private readonly forecastUrl = 'https://api.open-meteo.com/v1/forecast';
  private readonly geocodingUrl = 'https://geocoding-api.open-meteo.com/v1/search';

  getForecast(city: City): Observable<WeatherSnapshot> {
    const params = new HttpParams()
      .set('latitude', city.latitude.toString())
      .set('longitude', city.longitude.toString())
      .set('timezone', 'auto')
      .set('forecast_days', '5')
      .set('temperature_unit', 'celsius')
      .set('wind_speed_unit', 'kmh')
      .set(
        'current',
        'temperature_2m,apparent_temperature,relative_humidity_2m,is_day,weather_code,wind_speed_10m,wind_direction_10m',
      )
      .set('hourly', 'temperature_2m,weather_code,precipitation_probability')
      .set(
        'daily',
        'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
      );

    return this.http
      .get<OpenMeteoForecastResponse>(this.forecastUrl, { params })
      .pipe(map((response) => this.mapForecast(response, city)));
  }

  searchCities(query: string): Observable<City[]> {
    const params = new HttpParams()
      .set('name', query)
      .set('count', '10')
      .set('language', 'en')
      .set('format', 'json');

    return this.http.get<OpenMeteoGeocodingResponse>(this.geocodingUrl, { params }).pipe(
      map((response) =>
        (response.results ?? []).map((result) => ({
          name: result.name,
          country: result.country ?? '',
          countryCode: result.country_code ?? '',
          latitude: result.latitude,
          longitude: result.longitude,
          timezone: result.timezone ?? 'auto',
        })),
      ),
    );
  }

  private mapForecast(response: OpenMeteoForecastResponse, city: City): WeatherSnapshot {
    const current: CurrentWeather = {
      time: response.current.time,
      temperature: response.current.temperature_2m,
      apparentTemperature: response.current.apparent_temperature,
      humidity: response.current.relative_humidity_2m,
      windSpeed: response.current.wind_speed_10m,
      windDirection: response.current.wind_direction_10m,
      isDay: response.current.is_day === 1,
      condition: this.mapWeatherCode(response.current.weather_code),
    };

    const currentHour = current.time.slice(0, 13);
    const startIndex = response.hourly.time.findIndex((time) => time.slice(0, 13) >= currentHour);
    const hourly: HourlyWeather[] = response.hourly.time
      .slice(startIndex < 0 ? 0 : startIndex)
      .map((time, index) => {
        const sourceIndex = (startIndex < 0 ? 0 : startIndex) + index;
        return {
          time,
          temperature: response.hourly.temperature_2m[sourceIndex],
          precipitationProbability: response.hourly.precipitation_probability[sourceIndex],
          condition: this.mapWeatherCode(response.hourly.weather_code[sourceIndex]),
        };
      });

    const daily: DailyWeather[] = response.daily.time.map((date, index) => ({
      date,
      temperatureMin: response.daily.temperature_2m_min[index],
      temperatureMax: response.daily.temperature_2m_max[index],
      precipitationProbability: response.daily.precipitation_probability_max[index],
      condition: this.mapWeatherCode(response.daily.weather_code[index]),
    }));

    return { location: city, current, hourly, daily };
  }

  private mapWeatherCode(code: number): WeatherCondition {
    if (code === 0) {
      return { kind: 'clear', label: 'Clear sky', icon: '☀️' };
    }
    if (code === 1 || code === 2) {
      return {
        kind: 'partly-cloudy',
        label: 'Partly cloudy',
        icon: '🌤️',
      };
    }
    if (code === 3) {
      return { kind: 'cloudy', label: 'Cloudy', icon: '☁️' };
    }
    if (code === 45 || code === 48) {
      return { kind: 'fog', label: 'Fog', icon: '🌫️' };
    }
    if (code === 51 || code === 53 || code === 55 || code === 56 || code === 57) {
      return { kind: 'drizzle', label: 'Drizzle', icon: '🌦️' };
    }
    if (
      code === 61 ||
      code === 63 ||
      code === 65 ||
      code === 66 ||
      code === 67 ||
      code === 80 ||
      code === 81 ||
      code === 82
    ) {
      return { kind: 'rain', label: 'Rain', icon: '🌧️' };
    }
    if (code === 71 || code === 73 || code === 75 || code === 77 || code === 85 || code === 86) {
      return { kind: 'snow', label: 'Snow', icon: '❄️' };
    }
    return { kind: 'storm', label: 'Thunderstorm', icon: '⛈️' };
  }
}
