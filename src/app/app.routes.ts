import { Routes } from '@angular/router';

import { autenticadoGuard, visitanteGuard } from './core/auth/autenticacao.guard';
import { Principal } from './layout/principal/principal';

export const routes: Routes = [
  {
    path: '',
    component: Principal,
    children: [
      {
        path: '',
        title: 'Início',
        loadComponent: () =>
          import('./features/clientes/inicio/inicio').then((m) => m.Inicio),
      },
      {
    path: 'admin',
    canActivate: [autenticadoGuard],
    loadChildren: () =>
      import('./features/administradores/administradores.routes').then(
        (m) => m.ADMINISTRADORES_ROUTES,
      ),
  },

    ],
  },
  {
    path: '',
    canActivate: [visitanteGuard],
    loadChildren: () =>
      import('./features/autenticacao/autenticacao.routes').then((m) => m.AUTENTICACAO_ROUTES),
  },
  {
    path: 'cliente',
    canActivate: [autenticadoGuard],
    loadChildren: () =>
      import('./features/clientes/clientes.routes').then((m) => m.CLIENTES_ROUTES),
  },

  {
    path: '**',
    redirectTo: '',
  },
];
