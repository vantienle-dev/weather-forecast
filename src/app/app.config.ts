import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideClientHydration } from '@angular/platform-browser';
import { WEATHER_SOURCE } from './weather/weather-source';
import { OpenMeteoWeatherSource } from './weather/open-meteo-weather-source';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideHttpClient(),
    {
      provide: WEATHER_SOURCE,
      useClass: OpenMeteoWeatherSource,
    },
  ]
};
