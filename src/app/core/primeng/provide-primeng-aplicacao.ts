import { EnvironmentProviders } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';

import { presetPrimengMarca } from './primeng-preset-marca';

/** Providers globais do PrimeNG (tema + animações). */
export function providePrimengAplicacao(): EnvironmentProviders[] {
  return [
    provideAnimationsAsync(),
    providePrimeNG({
      ripple: true,
      theme: {
        preset: presetPrimengMarca,
        options: {
          darkModeSelector: false,
        },
      },
    }),
  ];
}