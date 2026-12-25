import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideClientHydration } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { WEATHER_SOURCE } from './features/weather/weather-source';
import { OpenMeteoWeatherSource } from './features/weather/open-meteo-weather-source';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideHttpClient(),
    provideRouter(routes),
    {
      provide: WEATHER_SOURCE,
      useClass: OpenMeteoWeatherSource,
    },
  ]
};
