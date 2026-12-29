import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

/** Tema Aura com primária alinhada às tokens `--cor-marca` do template. */
export const presetPrimengMarca = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#fff7f8',
      100: '#fdecef',
      200: '#fbd6de',
      300: '#f5a8b8',
      400: '#e54c6c',
      500: '#c2441c',
      600: '#c3002f',
      700: '#9a0025',
      800: '#71001b',
      900: '#480011',
      950: '#240008',
    },
  },
});
