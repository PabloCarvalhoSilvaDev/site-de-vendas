import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AutenticacaoService } from './autenticacao.service';

/** Impede acesso às telas públicas de autenticação quando já estiver logado. */
export const visitanteGuard: CanActivateFn = () => {
  const auth = inject(AutenticacaoService);
  const router = inject(Router);

  return auth.estaAutenticado() ? router.createUrlTree(['/']) : true;
};

/** Exige usuário autenticado para acessar áreas protegidas. */
export const autenticadoGuard: CanActivateFn = () => {
  const auth = inject(AutenticacaoService);
  const router = inject(Router);

  return auth.estaAutenticado() ? true : router.createUrlTree(['/login']);
};
