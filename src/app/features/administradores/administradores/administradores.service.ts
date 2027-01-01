import { Injectable, signal } from '@angular/core';

export interface Administrador {
  [campo: string]: string | undefined;
  id: string;
  nome: string;
  email: string;
  telefone: string;
  dataCadastro: string;
  cpf?: string;
}

export interface NovoAdministrador {
  nome: string;
  email: string;
  telefone: string;
  cpf: string;
}

@Injectable({ providedIn: 'root' })
export class AdministradoresService {
  readonly administradores = signal<Administrador[]>([
    {
      id: '1',
      nome: 'Ana Martins',
      email: 'ana.martins@exemplo.com',
      telefone: '(11) 91234-5678',
      dataCadastro: '2025-08-12T12:00:00.000Z',
    },
    {
      id: '2',
      nome: 'Carlos Souza',
      email: 'carlos.souza@exemplo.com',
      telefone: '(21) 92345-6789',
      dataCadastro: '2025-10-03T12:00:00.000Z',
    },
  ]);

  private proximoId = this.administradores().length + 1;

  criar(dados: NovoAdministrador): Administrador {
    const administrador: Administrador = {
      ...dados,
      id: String(this.proximoId),
      dataCadastro: new Date().toISOString(),
    };
    this.proximoId += 1;
    this.administradores.update((administradores) => [...administradores, administrador]);
    return administrador;
  }

  buscarPorId(id: string): Administrador | undefined {
    return this.administradores().find((administrador) => administrador.id === id);
  }

  atualizar(id: string, dados: NovoAdministrador): boolean {
    const existe = this.buscarPorId(id);

    if (!existe) {
      return false;
    }

    this.administradores.update((administradores) =>
      administradores.map((administrador) =>
        administrador.id === id ? { ...administrador, ...dados } : administrador,
      ),
    );
    return true;
  }

  excluir(id: string): void {
    this.administradores.update((administradores) =>
      administradores.filter((administrador) => administrador.id !== id),
    );
  }
}
