import {
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { forkJoin } from 'rxjs';
import { WEATHER_SOURCE } from './features/weather/weather-source';
import { City, WeatherSnapshot } from './features/weather/weather.models';
import { CITY_OPTIONS, HELSINKI } from './features/weather/cities';
import { CurrentWeatherComponent } from './features/weather/components/current-weather.component';
import { DailyForecastComponent } from './features/weather/components/daily-forecast.component';
import { FeaturedCitiesComponent } from './features/weather/components/featured-cities.component';
import { HourlyForecastComponent } from './features/weather/components/hourly-forecast.component';
import { WeatherHeaderComponent } from './features/weather/components/weather-header.component';

@Component({
  encapsulation: ViewEncapsulation.None,
  imports: [
    CurrentWeatherComponent,
    DailyForecastComponent,
    FeaturedCitiesComponent,
    HourlyForecastComponent,
    WeatherHeaderComponent,
  ],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private readonly weatherSource = inject(WEATHER_SOURCE);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly selectedCity = signal<City>(HELSINKI);
  protected readonly weather = signal<WeatherSnapshot | null>(null);
  protected readonly featuredWeather = signal<WeatherSnapshot[]>([]);
  protected readonly searchResults = signal<City[]>([]);
  protected readonly temperatureUnit = signal<'celsius' | 'fahrenheit'>(
    'celsius',
  );
  protected readonly loading = signal(true);
  protected readonly featuredLoading = signal(true);
  protected readonly searchLoading = signal(false);
  protected readonly error = signal('');
  protected readonly searchQuery = signal('');

  protected readonly cityOptions = CITY_OPTIONS;

  ngOnInit(): void {
    this.loadWeather(HELSINKI);
    this.loadFeaturedCities();
  }

  protected loadWeather(city: City): void {
    this.selectedCity.set(city);
    this.loading.set(true);
    this.error.set('');

    this.weatherSource
      .getForecast(city)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (snapshot) => {
          this.weather.set(snapshot);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Could not load weather. Please try again.');
          this.loading.set(false);
        },
      });
  }

  protected onSearchSubmit(): void {
    const query = this.searchQuery().trim();
    if (!query) {
      return;
    }

    this.searchLoading.set(true);
    this.weatherSource
      .searchCities(query)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (cities) => {
          this.searchResults.set(cities);
          this.searchLoading.set(false);
        },
        error: () => {
          this.searchResults.set([]);
          this.searchLoading.set(false);
        },
      });
  }

  protected selectSearchResult(city: City): void {
    this.searchResults.set([]);
    this.searchQuery.set('');
    this.loadWeather(city);
  }

  protected toggleUnit(): void {
    this.temperatureUnit.update((unit) =>
      unit === 'celsius' ? 'fahrenheit' : 'celsius',
    );
  }

  private loadFeaturedCities(): void {
    const cities = this.cityOptions.slice(1, 4);
    forkJoin(cities.map((city) => this.weatherSource.getForecast(city)))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (snapshots) => {
          this.featuredWeather.set(snapshots);
          this.featuredLoading.set(false);
        },
        error: () => {
          this.featuredLoading.set(false);
        },
      });
  }
}
