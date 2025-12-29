import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import {provideHttpClient, withFetch} from '@angular/common/http';
import {provideClientHydration} from '@angular/platform-browser';
import {routes} from './app.routes';
import {provideRouter} from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(), // <- Au lieu de provideZoneChangeDetection
    provideRouter(routes),
    provideClientHydration(),
    provideHttpClient(withFetch())
  ]
};
