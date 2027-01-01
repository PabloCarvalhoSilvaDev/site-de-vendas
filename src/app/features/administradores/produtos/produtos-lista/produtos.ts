import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { CampoBusca } from '../../../../shared/campo-busca/campo-busca';
import { ColunaTabela, Tabela, TemplateCelulaTabela } from '../../../../shared/tabela/tabela';
import { ProdutosCatalogoService } from '../data-access/produtos-catalogo.service';

@Component({
  selector: 'app-produtos',
  imports: [CampoBusca, Button, RouterLink, Tabela, TemplateCelulaTabela],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Produtos {
  private readonly catalogo = inject(ProdutosCatalogoService);

  readonly colunas: ColunaTabela[] = [
    { campo: 'id', titulo: 'ID', largura: '5rem' },
    { campo: 'produto', titulo: 'Produto', largura: '33%' },
    { campo: 'preco', titulo: 'Preço', formato: 'moeda' },
    { campo: 'estoque', titulo: 'Estoque' },
    { campo: 'categoria', titulo: 'Categoria' },
    { campo: 'acoes', titulo: 'Ações', alinhamento: 'center', largura: '10rem' },
  ];

  readonly produtos = this.catalogo.produtos;
  readonly termoBusca = signal('');
  readonly produtosFiltrados = computed(() => {
    const termo = this.normalizarBusca(this.termoBusca().trim());

    if (!termo) {
      return this.produtos();
    }

    return this.produtos().filter((produto) =>
      ['nome', 'sku'].some((campo) => {
        const valor = produto[campo];
        return typeof valor === 'string' && this.normalizarBusca(valor).includes(termo);
      }),
    );
  });

  private readonly formatadorMoeda = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  formatarMoeda(valor: unknown): string {
    return typeof valor === 'number' ? this.formatadorMoeda.format(valor) : '';
  }

  atualizarBusca(termo: string): void {
    this.termoBusca.set(termo);
  }

  excluirProduto(id: string): void {
    const produto = this.catalogo.buscarPorId(id);

    if (produto && window.confirm(`Deseja excluir o produto "${produto.nome}"?`)) {
      this.catalogo.excluir(id);
    }
  }

  private normalizarBusca(valor: string): string {
    return valor
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }
}
