import { Injectable, signal } from '@angular/core';

export interface Produto {
  [campo: string]: string | number;
  id: string;
  nome: string;
  sku: string;
  preco: number;
  estoque: number;
  categoria: string;
  descricao: string;
}

@Injectable({ providedIn: 'root' })
export class ProdutosCatalogoService {
  readonly produtos = signal<Produto[]>([
    {
      id: '1',
      nome: 'Liquidificador 1200W',
      sku: 'LIQ-1200-PR',
      preco: 249.9,
      estoque: 12,
      categoria: 'Eletrodomésticos',
      descricao: 'Liquidificador de alta potência.',
    },
    {
      id: '2',
      nome: 'Air fryer 4L',
      sku: 'AIR-4L-DIG',
      preco: 429.9,
      estoque: 8,
      categoria: 'Eletrodomésticos',
      descricao: 'Fritadeira elétrica digital de 4 litros.',
    },
    {
      id: '3',
      nome: 'Chaleira elétrica 1,7L',
      sku: 'CHA-17-INOX',
      preco: 139.9,
      estoque: 20,
      categoria: 'Utilidades domésticas',
      descricao: 'Chaleira elétrica em aço inoxidável.',
    },
  ]);

  private proximoId = this.produtos().length + 1;

  gerarId(): string {
    const id = String(this.proximoId);
    this.proximoId += 1;
    return id;
  }

  buscarPorId(id: string): Produto | undefined {
    return this.produtos().find((produto) => produto.id === id);
  }

  criar(produto: Produto): void {
    this.produtos.update((produtos) => [...produtos, produto]);
  }

  atualizar(produtoAtualizado: Produto): boolean {
    if (!this.buscarPorId(produtoAtualizado.id)) {
      return false;
    }

    this.produtos.update((produtos) =>
      produtos.map((produto) =>
        produto.id === produtoAtualizado.id ? produtoAtualizado : produto,
      ),
    );
    return true;
  }

  excluir(id: string): boolean {
    if (!this.buscarPorId(id)) {
      return false;
    }

    this.produtos.update((produtos) => produtos.filter((produto) => produto.id !== id));
    return true;
  }
}
