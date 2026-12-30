import { Injectable, signal } from '@angular/core';

export type PerfilUsuario = 'administrador' | 'cliente';

@Injectable({
  providedIn: 'root',
})
export class AutenticacaoService {
  readonly estaAutenticado = signal(false);
  readonly perfil = signal<PerfilUsuario | null>(null);
}
