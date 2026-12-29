import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter, TitleStrategy } from '@angular/router';
import { routes } from './app.routes';
import { providePrimengAplicacao } from './core/primeng/provide-primeng-aplicacao';
import { TituloAplicacaoStrategy } from './core/titulo/titulo-aplicacao.strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    { provide: TitleStrategy, useClass: TituloAplicacaoStrategy },
    ...providePrimengAplicacao(),
  ],
};
