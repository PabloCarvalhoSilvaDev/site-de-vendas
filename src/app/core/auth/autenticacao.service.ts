import { Injectable, computed, signal } from '@angular/core';

export type PerfilUsuario = 'administrador' | 'cliente';

@Injectable({
  providedIn: 'root',
})
export class AutenticacaoService {
  readonly estaAutenticado = signal(false);
  readonly perfis = signal<PerfilUsuario[]>([]);

  readonly ehAdministrador = computed(() => this.perfis().includes('administrador'));
  readonly ehCliente = computed(() => this.perfis().includes('cliente'));
}
