import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter, Router } from '@angular/router';
import { CategoriasService } from '../categorias.service';
import { CategoriaFormulario } from './categoria-formulario';

describe('CategoriaFormulario', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoriaFormulario],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('deve cadastrar uma categoria principal', () => {
    TestBed.overrideProvider(ActivatedRoute, {
      useValue: criarRotaFalsa({ path: 'novo' }),
    });

    const fixture = TestBed.createComponent(CategoriaFormulario);
    const servico = TestBed.inject(CategoriasService);
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.resolveTo(true);

    fixture.componentInstance.formulario.controls.nome.setValue('Papelaria');
    fixture.componentInstance.salvar();

    const criada = servico.categorias().find((categoria) => categoria.nome === 'Papelaria');
    expect(criada?.categoriaPaiId).toBeNull();
    expect(router.navigate).toHaveBeenCalledWith(['/admin/categorias']);
  });

  it('deve criar subcategoria sob a categoria principal selecionada', () => {
    TestBed.overrideProvider(ActivatedRoute, {
      useValue: criarRotaFalsa({
        path: 'categorias/nova-subcategoria',
        categoriaPaiId: '1',
      }),
    });

    const fixture = TestBed.createComponent(CategoriaFormulario);
    const servico = TestBed.inject(CategoriasService);

    expect(fixture.componentInstance.ehSubcategoria).toBeTrue();
    expect(fixture.componentInstance.formulario.controls.categoriaPaiId.value).toBe('1');

    fixture.componentInstance.formulario.controls.nome.setValue('Batedeiras');
    fixture.componentInstance.salvar();

    expect(
      servico
        .categorias()
        .some((categoria) => categoria.nome === 'Batedeiras' && categoria.categoriaPaiId === '1'),
    ).toBeTrue();
  });

  it('deve carregar e atualizar a categoria no modo de edição', () => {
    TestBed.overrideProvider(ActivatedRoute, {
      useValue: criarRotaFalsa({ path: ':id/editar', id: '2' }),
    });

    const fixture = TestBed.createComponent(CategoriaFormulario);
    const servico = TestBed.inject(CategoriasService);

    expect(fixture.componentInstance.formulario.controls.nome.value).toBe('Liquidificadores');
    fixture.componentInstance.formulario.controls.nome.setValue('Liquidificadores domésticos');
    fixture.componentInstance.salvar();

    expect(servico.buscarPorId('2')?.nome).toBe('Liquidificadores domésticos');
  });
});

function criarRotaFalsa(opcoes: { path: string; id?: string; categoriaPaiId?: string }) {
  return {
    snapshot: {
      paramMap: { get: (chave: string) => (chave === 'id' ? (opcoes.id ?? null) : null) },
      queryParamMap: {
        get: (chave: string) =>
          chave === 'categoriaPaiId' ? (opcoes.categoriaPaiId ?? null) : null,
      },
      data: opcoes.path.endsWith('nova-subcategoria') ? { tipoCategoria: 'subcategoria' } : {},
      routeConfig: { path: opcoes.path },
    },
  };
}
