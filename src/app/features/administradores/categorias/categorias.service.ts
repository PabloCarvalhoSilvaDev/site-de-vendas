import { Injectable, signal } from '@angular/core';

export interface Categoria {
  id: string;
  nome: string;
  categoriaPaiId: string | null;
}

export type DadosCategoria = Pick<Categoria, 'nome' | 'categoriaPaiId'>;

@Injectable({ providedIn: 'root' })
export class CategoriasService {
  readonly categorias = signal<Categoria[]>([
    { id: '1', nome: 'Eletrodomésticos', categoriaPaiId: null },
    { id: '2', nome: 'Liquidificadores', categoriaPaiId: '1' },
    { id: '3', nome: 'Fritadeiras', categoriaPaiId: '1' },
    { id: '4', nome: 'Utilidades domésticas', categoriaPaiId: null },
    { id: '5', nome: 'Utensílios de cozinha', categoriaPaiId: '4' },
    { id: '6', nome: 'Moda', categoriaPaiId: null },
  ]);

  private proximoId = this.categorias().length + 1;

  buscarPorId(id: string): Categoria | undefined {
    return this.categorias().find((categoria) => categoria.id === id);
  }

  criar(dados: DadosCategoria): Categoria {
    const categoria: Categoria = { ...dados, id: String(this.proximoId) };
    this.proximoId += 1;
    this.categorias.update((categorias) => [...categorias, categoria]);
    return categoria;
  }

  atualizar(id: string, dados: DadosCategoria): boolean {
    if (!this.buscarPorId(id)) {
      return false;
    }

    this.categorias.update((categorias) =>
      categorias.map((categoria) => (categoria.id === id ? { ...categoria, ...dados } : categoria)),
    );
    return true;
  }

  categoriaPaiValida(id: string): boolean {
    const categoria = this.buscarPorId(id);
    return categoria !== undefined && categoria.categoriaPaiId === null;
  }

  buscarSubcategorias(categoriaPaiId: string): Categoria[] {
    return this.categorias().filter((categoria) => categoria.categoriaPaiId === categoriaPaiId);
  }

  excluir(id: string): boolean {
    const categoria = this.buscarPorId(id);

    if (!categoria || this.buscarSubcategorias(id).length > 0) {
      return false;
    }

    this.categorias.update((categorias) => categorias.filter((item) => item.id !== id));
    return true;
  }

  realocarSubcategoriasEExcluir(id: string, destinoId: string): boolean {
    const categoria = this.buscarPorId(id);

    if (
      !categoria ||
      categoria.categoriaPaiId !== null ||
      !this.categoriaPaiValida(destinoId) ||
      id === destinoId
    ) {
      return false;
    }

    this.categorias.update((categorias) =>
      categorias
        .filter((item) => item.id !== id)
        .map((item) =>
          item.categoriaPaiId === id ? { ...item, categoriaPaiId: destinoId } : item,
        ),
    );
    return true;
  }

  nomeDisponivel(nome: string, categoriaPaiId: string | null, ignorarId?: string): boolean {
    const nomeNormalizado = this.normalizar(nome);

    return !this.categorias().some(
      (categoria) =>
        categoria.id !== ignorarId &&
        categoria.categoriaPaiId === categoriaPaiId &&
        this.normalizar(categoria.nome) === nomeNormalizado,
    );
  }

  private normalizar(valor: string): string {
    return valor
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toLowerCase();
  }
}
