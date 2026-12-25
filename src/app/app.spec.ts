import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { App } from './app';
import { WEATHER_SOURCE } from './features/weather/weather-source';
import { WeatherSnapshot } from './features/weather/weather.models';

const snapshot: WeatherSnapshot = {
  location: {
    name: 'Helsinki',
    country: 'Finland',
    countryCode: 'FI',
    latitude: 60.1695,
    longitude: 24.9354,
    timezone: 'Europe/Helsinki',
  },
  current: {
    time: '2026-12-23T10:00',
    temperature: 2,
    apparentTemperature: 0,
    humidity: 80,
    windSpeed: 12,
    windDirection: 180,
    isDay: true,
    condition: { kind: 'clear', label: 'Clear sky', icon: '☀️' },
  },
  hourly: [],
  daily: [],
};

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        {
          provide: WEATHER_SOURCE,
          useValue: {
            getForecast: () => of(snapshot),
            searchCities: () => of([]),
          },
        },
      ],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the selected city', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Helsinki');
  });

  it('should render country flags in the city selector', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(
      compiled.querySelector('.select-control')?.textContent,
    ).toContain('Helsinki');
    expect(
      compiled.querySelector('.selected-country-flag')?.textContent,
    ).toContain('🇫🇮');
  });
});
