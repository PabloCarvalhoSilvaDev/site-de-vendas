import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LayoutAutenticacao } from './layout-autenticacao';

describe('LayoutAutenticacao', () => {
  let component: LayoutAutenticacao;
  let fixture: ComponentFixture<LayoutAutenticacao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LayoutAutenticacao],
    }).compileComponents();

    fixture = TestBed.createComponent(LayoutAutenticacao);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve exibir o nome da marca padrão', () => {
    const marca = fixture.nativeElement.querySelector('.layout-autenticacao__nome-marca');
    expect(marca?.textContent?.trim()).toBe('Site de Vendas');
  });

  it('deve exibir título e subtítulo quando informados', () => {
    fixture.componentRef.setInput('titulo', 'Entrar');
    fixture.componentRef.setInput('subtitulo', 'Acesse sua conta');
    fixture.detectChanges();

    const titulo = fixture.nativeElement.querySelector('.layout-autenticacao__titulo');
    const subtitulo = fixture.nativeElement.querySelector('.layout-autenticacao__subtitulo');
    expect(titulo?.textContent?.trim()).toBe('Entrar');
    expect(subtitulo?.textContent?.trim()).toBe('Acesse sua conta');
  });
});
