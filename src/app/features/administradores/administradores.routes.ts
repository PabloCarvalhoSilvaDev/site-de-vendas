import { Routes } from '@angular/router';

export const ADMINISTRADORES_ROUTES: Routes = [
  {
    path: 'produtos',
    title: 'Produtos',
    loadComponent: () => import('./produtos/produtos').then((m) => m.Produtos),
  },
  {
    path: '',
    redirectTo: 'produtos',
    pathMatch: 'full',
  },
];
