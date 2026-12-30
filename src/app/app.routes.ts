import { Routes } from '@angular/router';

import { Principal } from './layout/principal/principal';

export const routes: Routes = [
  {
    path: '',
    component: Principal,
    children: [
      {
        path: '',
        title: 'Início',
        loadComponent: () => import('./features/inicio/inicio').then((m) => m.Inicio),
      },
      {
        path: 'sobre',
        title: 'Sobre',
        loadComponent: () => import('./features/sobre/sobre').then((m) => m.Sobre),
      },
      {
        path: 'produtos',
        title: 'Produtos',
        loadComponent: () => import('./features/produtos/produtos').then((m) => m.Produtos),
      },
      {
        path: 'empresas',
        title: 'Empresas',
        loadComponent: () => import('./features/empresas/empresas').then((m) => m.Empresas),
      },
    ],
  },
  {
    path: 'login',
    title: 'Entrar',
    loadComponent: () =>
      import('./features/autenticacao/login/login').then((m) => m.Login),
  },
  {
    path: 'criar-conta',
    title: 'Criar conta',
    loadComponent: () =>
      import('./features/autenticacao/criar-conta/criar-conta').then((m) => m.CriarConta),
  },
  {
    path: 'esqueci-senha',
    title: 'Esqueci a senha',
    loadComponent: () =>
      import('./features/autenticacao/esqueci-senha/esqueci-senha').then((m) => m.EsqueciSenha),
  },
  {
    path: 'nova-senha',
    title: 'Nova senha',
    loadComponent: () =>
      import('./features/autenticacao/nova-senha/nova-senha').then((m) => m.NovaSenha),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
