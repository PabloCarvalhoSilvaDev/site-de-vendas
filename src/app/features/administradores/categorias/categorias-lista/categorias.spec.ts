import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { CategoriasService } from '../categorias.service';
import { Categorias } from './categorias';

describe('Categorias', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Categorias],
      providers: [provideNoopAnimations(), provideRouter([])],
    }).compileComponents();
  });

  it('deve exibir a busca, ações e a TreeTable de categorias', () => {
    const fixture = TestBed.createComponent(Categorias);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;
    expect(elemento.querySelector('app-campo-busca')).toBeTruthy();
    expect(elemento.querySelector('p-treetable')).toBeTruthy();
    expect(elemento.textContent).toContain('Categoria');
    expect(elemento.textContent).toContain('Ações');
    expect(elemento.textContent).toContain('Criar categoria');
    expect(elemento.textContent).not.toContain('Criar subcategoria');
    expect(
      elemento.querySelector('button[aria-label="Criar subcategoria em Eletrodomésticos"]'),
    ).toBeTruthy();
    expect(elemento.querySelector('button[aria-label="Excluir Eletrodomésticos"]')).toBeTruthy();
    expect(elemento.querySelector('button[aria-label="Excluir Liquidificadores"]')).toBeTruthy();
    expect(elemento.textContent).toContain('Liquidificadores');
  });

  it('deve filtrar por subcategoria mantendo a categoria principal como contexto', () => {
    const fixture = TestBed.createComponent(Categorias);
    const componente = fixture.componentInstance;

    componente.atualizarBusca('liquidificador');

    expect(componente.categoriasFiltradas().map((categoria) => categoria.nome)).toEqual([
      'Eletrodomésticos',
    ]);
    expect(
      componente.categoriasFiltradas()[0].subcategorias.map((categoria) => categoria.nome),
    ).toEqual(['Liquidificadores']);
  });

  it('deve manter todas as categorias quando a busca for limpa', () => {
    const fixture = TestBed.createComponent(Categorias);
    const componente = fixture.componentInstance;

    componente.atualizarBusca('Moda');
    expect(componente.categoriasFiltradas().length).toBe(1);

    componente.atualizarBusca('');
    expect(componente.categoriasFiltradas().length).toBe(3);
  });

  it('deve refletir categorias criadas e editadas no serviço', () => {
    const servico = TestBed.inject(CategoriasService);
    const categoria = servico.criar({ nome: 'Calçados', categoriaPaiId: null });
    expect(servico.buscarPorId(categoria.id)?.nome).toBe('Calçados');

    expect(
      servico.atualizar(categoria.id, { nome: 'Acessórios', categoriaPaiId: null }),
    ).toBeTrue();
    expect(servico.buscarPorId(categoria.id)?.nome).toBe('Acessórios');
  });

  it('deve realocar subcategorias para outra categoria antes de excluir a principal', () => {
    const fixture = TestBed.createComponent(Categorias);
    const servico = TestBed.inject(CategoriasService);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;
    elemento
      .querySelector<HTMLButtonElement>('button[aria-label="Excluir Eletrodomésticos"]')
      ?.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.dialogRealocacaoVisivel()).toBeTrue();
    expect(elemento.textContent).toContain('Liquidificadores');
    expect(elemento.textContent).toContain('Fritadeiras');

    fixture.componentInstance.destinoId.set('4');
    fixture.detectChanges();
    Array.from(elemento.querySelectorAll<HTMLButtonElement>('button'))
      .find((botao) => botao.textContent?.includes('Realocar e excluir'))
      ?.click();
    fixture.detectChanges();

    expect(servico.buscarPorId('1')).toBeUndefined();
    expect(servico.buscarPorId('2')?.categoriaPaiId).toBe('4');
    expect(servico.buscarPorId('3')?.categoriaPaiId).toBe('4');
  });

  it('deve excluir uma subcategoria somente após confirmação', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    const fixture = TestBed.createComponent(Categorias);
    const servico = TestBed.inject(CategoriasService);
    fixture.detectChanges();

    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('button[aria-label="Excluir Liquidificadores"]')
      ?.click();

    expect(window.confirm).toHaveBeenCalledWith('Deseja excluir "Liquidificadores"?');
    expect(servico.buscarPorId('2')).toBeUndefined();
  });

  it('deve manter a subcategoria quando a exclusão for cancelada', () => {
    spyOn(window, 'confirm').and.returnValue(false);
    const fixture = TestBed.createComponent(Categorias);
    const servico = TestBed.inject(CategoriasService);
    fixture.detectChanges();

    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('button[aria-label="Excluir Liquidificadores"]')
      ?.click();

    expect(servico.buscarPorId('2')?.nome).toBe('Liquidificadores');
  });
});
