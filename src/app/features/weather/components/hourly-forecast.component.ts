import { Component, input } from '@angular/core';
import { HourlyWeather } from '../weather.models';
import {
  formatHour,
  temperature,
  TemperatureUnit,
  unitSymbol,
} from '../weather-format';

@Component({
  selector: 'app-hourly-forecast',
  templateUrl: './hourly-forecast.component.html',
})
export class HourlyForecastComponent {
  readonly hourly = input.required<HourlyWeather[]>();
  readonly temperatureUnit = input<TemperatureUnit>('celsius');

  protected readonly temperature = temperature;
  protected readonly formatHour = formatHour;
  protected readonly unitSymbol = unitSymbol;
}
