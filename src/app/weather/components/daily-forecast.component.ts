import { Component, input } from '@angular/core';
import { DailyWeather } from '../weather.models';
import {
  formatDay,
  temperature,
  temperatureBarWidth,
  TemperatureUnit,
} from '../weather-format';

@Component({
  selector: 'app-daily-forecast',
  templateUrl: './daily-forecast.component.html',
})
export class DailyForecastComponent {
  readonly daily = input.required<DailyWeather[]>();
  readonly temperatureUnit = input<TemperatureUnit>('celsius');

  protected readonly formatDay = formatDay;
  protected readonly temperature = temperature;
  protected readonly temperatureBarWidth = temperatureBarWidth;
}
