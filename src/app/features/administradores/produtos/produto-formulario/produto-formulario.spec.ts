import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProdutoFormulario } from './produto-formulario';

describe('ProdutoFormulario', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdutoFormulario],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('deve gerar um ID sem exibi-lo no formulário', () => {
    const fixture = TestBed.createComponent(ProdutoFormulario);
    fixture.detectChanges();

    expect(fixture.componentInstance.id()).toBeTruthy();
    expect((fixture.nativeElement as HTMLElement).querySelector('#produto-id')).toBeNull();
  });

  it('deve exigir os campos obrigatórios antes de cadastrar', () => {
    const fixture = TestBed.createComponent(ProdutoFormulario);
    fixture.detectChanges();

    const componente = fixture.componentInstance;
    expect(componente.formulario.invalid).toBeTrue();

    componente.formulario.patchValue({
      nome: 'Produto',
      sku: 'PROD-01',
      preco: 19.9,
      estoque: 3,
      categoria: 'Acessórios',
    });
    expect(componente.formulario.valid).toBeTrue();
  });

  it('deve habilitar a confirmação somente quando o formulário for válido', () => {
    const fixture = TestBed.createComponent(ProdutoFormulario);
    fixture.detectChanges();

    const botao = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
      'button[type="submit"]',
    );
    expect(botao?.disabled).toBeTrue();

    fixture.componentInstance.formulario.patchValue({
      nome: 'Produto',
      sku: 'PROD-01',
      preco: 19.9,
      estoque: 3,
      categoria: 'Acessórios',
    });
    fixture.detectChanges();

    expect(botao?.disabled).toBeFalse();
  });

  it('deve aceitar apenas estoque inteiro', () => {
    const fixture = TestBed.createComponent(ProdutoFormulario);
    const estoque = fixture.componentInstance.formulario.controls.estoque;

    estoque.setValue(1.5);

    expect(estoque.hasError('pattern')).toBeTrue();
  });
});
