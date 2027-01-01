import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { TreeNode } from 'primeng/api';
import { DialogModule } from 'primeng/dialog';
import { TreeTableModule } from 'primeng/treetable';
import { CampoBusca } from '../../../../shared/campo-busca/campo-busca';
import { CategoriasService, Categoria } from '../categorias.service';

interface CategoriaArvore extends Categoria {
  subcategorias: Categoria[];
}

interface CategoriaTabela {
  id: string;
  nome: string;
  categoriaPaiId: string | null;
  tipo: 'Categoria' | 'Subcategoria';
}

@Component({
  selector: 'app-categorias',
  imports: [Button, CampoBusca, DialogModule, RouterLink, TreeTableModule],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Categorias {
  private readonly servico = inject(CategoriasService);

  readonly termoBusca = signal('');
  readonly dialogRealocacaoVisivel = signal(false);
  readonly categoriaPendenteExclusao = signal<Categoria | null>(null);
  readonly destinoId = signal('');
  readonly erroExclusao = signal('');
  readonly destinosRealocacao = computed(() => {
    const origemId = this.categoriaPendenteExclusao()?.id;
    return this.servico
      .categorias()
      .filter((categoria) => categoria.categoriaPaiId === null && categoria.id !== origemId);
  });
  readonly subcategoriasPendentes = computed(() => {
    const origemId = this.categoriaPendenteExclusao()?.id;
    return origemId ? this.servico.buscarSubcategorias(origemId) : [];
  });
  readonly categoriasFiltradas = computed(() => {
    const termo = this.normalizarBusca(this.termoBusca().trim());
    const todas = this.servico.categorias();
    const principais = todas.filter((categoria) => categoria.categoriaPaiId === null);

    return principais.reduce<CategoriaArvore[]>((arvore, principal) => {
      const subcategorias = todas.filter((categoria) => categoria.categoriaPaiId === principal.id);
      const categoriaPrincipalCombina = this.normalizarBusca(principal.nome).includes(termo);
      const subcategoriasVisiveis =
        categoriaPrincipalCombina || !termo
          ? subcategorias
          : subcategorias.filter((subcategoria) =>
              this.normalizarBusca(subcategoria.nome).includes(termo),
            );

      if (!termo || categoriaPrincipalCombina || subcategoriasVisiveis.length > 0) {
        arvore.push({ ...principal, subcategorias: subcategoriasVisiveis });
      }

      return arvore;
    }, []);
  });
  readonly nosTabela = computed<TreeNode<CategoriaTabela>[]>(() =>
    this.categoriasFiltradas().map((categoria) => ({
      key: categoria.id,
      expanded: true,
      data: {
        id: categoria.id,
        nome: categoria.nome,
        categoriaPaiId: null,
        tipo: 'Categoria',
      },
      children: categoria.subcategorias.map((subcategoria) => ({
        key: subcategoria.id,
        leaf: true,
        data: {
          id: subcategoria.id,
          nome: subcategoria.nome,
          categoriaPaiId: categoria.id,
          tipo: 'Subcategoria',
        },
      })),
    })),
  );

  atualizarBusca(termo: string): void {
    this.termoBusca.set(termo);
  }

  solicitarExclusao(categoriaDaLinha: CategoriaTabela): void {
    const categoria = this.servico.buscarPorId(categoriaDaLinha.id);

    if (!categoria) {
      this.erroExclusao.set('A categoria não foi encontrada.');
      return;
    }

    this.erroExclusao.set('');

    if (
      categoria.categoriaPaiId === null &&
      this.servico.buscarSubcategorias(categoria.id).length
    ) {
      this.categoriaPendenteExclusao.set(categoria);
      this.destinoId.set('');
      this.dialogRealocacaoVisivel.set(true);
      return;
    }

    if (
      window.confirm(`Deseja excluir "${categoria.nome}"?`) &&
      !this.servico.excluir(categoria.id)
    ) {
      this.erroExclusao.set('Não foi possível excluir o item. Atualize a tela e tente novamente.');
    }
  }

  selecionarDestino(evento: Event): void {
    this.destinoId.set((evento.target as HTMLSelectElement).value);
  }

  confirmarRealocacao(): void {
    const categoria = this.categoriaPendenteExclusao();
    const destinoId = this.destinoId();

    if (!categoria || !destinoId) {
      return;
    }

    if (!this.servico.realocarSubcategoriasEExcluir(categoria.id, destinoId)) {
      this.erroExclusao.set(
        'Não foi possível realocar as subcategorias. Confira a categoria escolhida.',
      );
      return;
    }

    this.dialogRealocacaoVisivel.set(false);
    this.categoriaPendenteExclusao.set(null);
    this.destinoId.set('');
    this.erroExclusao.set('');
  }

  cancelarRealocacao(): void {
    this.dialogRealocacaoVisivel.set(false);
    this.categoriaPendenteExclusao.set(null);
    this.destinoId.set('');
  }

  private normalizarBusca(valor: string): string {
    return valor
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }
}
