import { Routes } from '@angular/router';

export const AUTENTICACAO_ROUTES: Routes = [
  {
    path: 'login',
    title: 'Entrar',
    loadComponent: () => import('./login/login').then((m) => m.Login),
  },
  {
    path: 'criar-conta',
    title: 'Criar conta',
    loadComponent: () => import('./criar-conta/criar-conta').then((m) => m.CriarConta),
  },
  {
    path: 'esqueci-senha',
    title: 'Esqueci a senha',
    loadComponent: () => import('./esqueci-senha/esqueci-senha').then((m) => m.EsqueciSenha),
  },
  {
    path: 'nova-senha',
    title: 'Nova senha',
    loadComponent: () => import('./nova-senha/nova-senha').then((m) => m.NovaSenha),
  },
  {
    path: 'escolher-perfil',
    title: 'Escolher perfil',
    loadComponent: () => import('./escolher-perfil/escolher-perfil').then((m) => m.EscolherPerfil),
  },
];
