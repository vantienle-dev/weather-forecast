import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  RdxSelectItem,
  RdxSelectItemIndicator,
  RdxSelectItemText,
  RdxSelectLabel,
  RdxSelectList,
  RdxSelectPopup,
  RdxSelectPortal,
  RdxSelectPositioner,
  RdxSelectRoot,
  RdxSelectTrigger,
  RdxSelectValue,
  RdxSelectValueChangeEvent,
} from '@radix-ng/primitives/select';
import { City } from '../weather.models';
import { countryFlag } from '../weather-format';

@Component({
  imports: [
    FormsModule,
    RdxSelectItem,
    RdxSelectItemIndicator,
    RdxSelectItemText,
    RdxSelectLabel,
    RdxSelectList,
    RdxSelectPopup,
    RdxSelectPortal,
    RdxSelectPositioner,
    RdxSelectRoot,
    RdxSelectTrigger,
    RdxSelectValue,
  ],
  selector: 'app-weather-header',
  templateUrl: './weather-header.component.html',
})
export class WeatherHeaderComponent {
  readonly selectedCity = input.required<City>();
  readonly cityOptions = input.required<City[]>();
  readonly searchResults = input<City[]>([]);
  readonly searchLoading = input(false);
  readonly searchQuery = input('');
  readonly temperatureUnit = input<'celsius' | 'fahrenheit'>('celsius');

  readonly cityChange = output<City>();
  readonly searchQueryChange = output<string>();
  readonly searchSubmit = output<void>();
  readonly unitToggle = output<void>();

  protected readonly countryFlag = countryFlag;
  protected readonly selectedCityName = linkedSignal(() =>
    this.selectedCity().name,
  );
  protected readonly selectItems = computed(() =>
    this.cityOptions().map((city) => ({
      value: city.name,
      label: `${city.name}, ${city.countryCode}`,
    })),
  );

  protected onValueChange(
    event: RdxSelectValueChangeEvent<string, false>,
  ): void {
    const city = this.cityOptions().find(
      (option) => option.name === event.value,
    );
    if (city) {
      this.cityChange.emit(city);
    }
  }

  protected selectSearchResult(city: City): void {
    this.cityChange.emit(city);
  }
}
