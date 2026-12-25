import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { City, WeatherSnapshot } from './weather.models';

export interface WeatherSource {
  getForecast(city: City): Observable<WeatherSnapshot>;
  searchCities(query: string): Observable<City[]>;
}

export const WEATHER_SOURCE = new InjectionToken<WeatherSource>('WEATHER_SOURCE');
