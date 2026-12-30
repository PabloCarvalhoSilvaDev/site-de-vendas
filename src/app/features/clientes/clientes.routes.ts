import { Routes } from '@angular/router';

export const CLIENTES_ROUTES: Routes = [
  {
    path: '',
    title: 'Início',
    loadComponent: () => import('./inicio/inicio').then((m) => m.Inicio),
  },
];
