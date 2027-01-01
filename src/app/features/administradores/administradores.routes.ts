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
    loadComponent: () => import('./produtos/produtos-lista/produtos').then((m) => m.Produtos),
  },
  {
    path: 'produtos/novo',
    title: 'Criar produto',
    loadComponent: () =>
      import('./produtos/produto-formulario/produto-formulario').then((m) => m.ProdutoFormulario),
  },
  {
    path: 'produtos/:id/editar',
    title: 'Editar produto',
    loadComponent: () =>
      import('./produtos/produto-formulario/produto-formulario').then((m) => m.ProdutoFormulario),
  },
  {
    path: 'categorias',
    title: 'Categorias',
    loadComponent: () =>
      import('./categorias/categorias-lista/categorias').then((m) => m.Categorias),
  },
  {
    path: 'categorias/novo',
    title: 'Criar categoria',
    loadComponent: () =>
      import('./categorias/categoria-formulario/categoria-formulario').then(
        (m) => m.CategoriaFormulario,
      ),
  },
  {
    path: 'categorias/nova-subcategoria',
    title: 'Criar subcategoria',
    data: { tipoCategoria: 'subcategoria' },
    loadComponent: () =>
      import('./categorias/categoria-formulario/categoria-formulario').then(
        (m) => m.CategoriaFormulario,
      ),
  },
  {
    path: 'categorias/:id/editar',
    title: 'Editar categoria',
    loadComponent: () =>
      import('./categorias/categoria-formulario/categoria-formulario').then(
        (m) => m.CategoriaFormulario,
      ),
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
    loadComponent: () =>
      import('./administradores/administradores-lista/administradores').then(
        (m) => m.Administradores,
      ),
  },
  {
    path: 'administradores/novo',
    title: 'Novo administrador',
    loadComponent: () =>
      import('./administradores/administrador-formulario/novo-administrador').then(
        (m) => m.NovoAdministrador,
      ),
  },
  {
    path: 'administradores/:id/editar',
    title: 'Editar administrador',
    loadComponent: () =>
      import('./administradores/administrador-formulario/novo-administrador').then(
        (m) => m.NovoAdministrador,
      ),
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
