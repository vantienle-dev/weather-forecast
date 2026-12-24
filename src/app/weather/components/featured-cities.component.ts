import { Component, input, output } from '@angular/core';
import { City, WeatherSnapshot } from '../weather.models';
import { temperature, TemperatureUnit } from '../weather-format';

@Component({
  selector: 'app-featured-cities',
  templateUrl: './featured-cities.component.html',
})
export class FeaturedCitiesComponent {
  readonly snapshots = input.required<WeatherSnapshot[]>();
  readonly loading = input(false);
  readonly temperatureUnit = input<TemperatureUnit>('celsius');

  readonly citySelect = output<City>();

  protected readonly temperature = temperature;
}
