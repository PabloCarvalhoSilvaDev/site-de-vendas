import { TestBed } from '@angular/core/testing';
import { Produto, ProdutosCatalogoService } from './produtos-catalogo.service';

describe('ProdutosCatalogoService', () => {
  it('deve criar e atualizar um produto pelo ID', () => {
    const catalogo = TestBed.inject(ProdutosCatalogoService);
    const produto: Produto = {
      id: catalogo.gerarId(),
      nome: 'Produto de teste',
      sku: 'TESTE-01',
      preco: 25,
      estoque: 4,
      categoria: 'Acessórios',
      descricao: 'Descrição de teste',
    };

    expect(produto.id).toBe('4');
    catalogo.criar(produto);
    expect(catalogo.buscarPorId(produto.id)?.nome).toBe('Produto de teste');

    const produtoAtualizado = { ...produto, nome: 'Produto atualizado' };
    expect(catalogo.atualizar(produtoAtualizado)).toBeTrue();
    expect(catalogo.buscarPorId(produto.id)?.nome).toBe('Produto atualizado');
    expect(catalogo.gerarId()).toBe('5');
  });
});
