import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
  APP_INITIALIZER
} from '@angular/core';

import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { MfeConfigService } from './services/mfe-config.service';

function initializeMFEConfig(mfeConfigService: MfeConfigService) {
  return () => mfeConfigService.loadMFEConfig();
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),

    provideRouter(routes),

    provideClientHydration(withEventReplay()),

    // ❌ remove: provideManifest()

    {
      provide: APP_INITIALIZER,
      useFactory: initializeMFEConfig,
      deps: [MfeConfigService],
      multi: true
    }
  ]
};
