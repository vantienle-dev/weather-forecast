import { Component, input } from '@angular/core';
import { WeatherSnapshot } from '../weather.models';
import { formatHour, round, temperature, TemperatureUnit, windDirection } from '../weather-format';

@Component({
  selector: 'app-current-weather',
  templateUrl: './current-weather.component.html',
})
export class CurrentWeatherComponent {
  readonly snapshot = input.required<WeatherSnapshot>();
  readonly temperatureUnit = input<TemperatureUnit>('celsius');

  protected readonly temperature = temperature;
  protected readonly round = round;
  protected readonly windDirection = windDirection;
  protected readonly formatHour = formatHour;
}
