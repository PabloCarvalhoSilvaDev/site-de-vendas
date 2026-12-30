import { Routes } from '@angular/router';

export const ADMINISTRADORES_ROUTES: Routes = [
  {
    path: 'dashboard',
    title: 'Dashboard',
    loadComponent: () => import('./dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'produtos',
    title: 'Produtos',
    loadComponent: () => import('./produtos/produtos').then((m) => m.Produtos),
  },
  {
    path: 'categorias',
    title: 'Categorias',
    loadComponent: () => import('./categorias/categorias').then((m) => m.Categorias),
  },
  {
    path: 'estoque',
    title: 'Estoque',
    loadComponent: () => import('./estoque/estoque').then((m) => m.Estoque),
  },
  {
    path: 'pedidos',
    title: 'Pedidos',
    loadComponent: () => import('./pedidos/pedidos').then((m) => m.Pedidos),
  },
  {
    path: 'administradores',
    title: 'Administradores',
    loadComponent: () => import('./administradores/administradores').then((m) => m.Administradores),
  },
  {
    path: 'auditoria',
    title: 'Auditoria',
    loadComponent: () => import('./auditoria/auditoria').then((m) => m.Auditoria),
  },
  {
    path: '',
    redirectTo: 'produtos',
    pathMatch: 'full',
  },
];
