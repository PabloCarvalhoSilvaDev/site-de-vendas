import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Produtos } from './produtos';

describe('Produtos', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Produtos],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('deve criar o componente', () => {
    const fixture = TestBed.createComponent(Produtos);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('deve renderizar a busca e a tabela de produtos', () => {
    const fixture = TestBed.createComponent(Produtos);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;
    expect(elemento.querySelector('app-campo-busca')).toBeTruthy();
    expect(elemento.querySelector('app-tabela')).toBeTruthy();
  });

  it('deve exibir o ID na tabela de produtos', () => {
    const fixture = TestBed.createComponent(Produtos);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;
    expect(elemento.querySelector('thead th')?.textContent?.trim()).toBe('ID');
    expect(elemento.querySelector('tbody tr td')?.textContent?.trim()).toBe('1');
  });

  it('deve filtrar produtos por nome ou código', fakeAsync(() => {
    const fixture = TestBed.createComponent(Produtos);
    fixture.detectChanges();

    const campo = (fixture.nativeElement as HTMLElement).querySelector<HTMLInputElement>('input')!;
    campo.value = 'CHA-17';
    campo.dispatchEvent(new Event('input'));
    tick(300);
    fixture.detectChanges();

    const linhas = (fixture.nativeElement as HTMLElement).querySelectorAll('tbody tr');
    expect(linhas.length).toBe(1);
    expect(linhas[0].textContent).toContain('Chaleira elétrica 1,7L');
  }));

  it('deve manter o produto quando a exclusão for cancelada', () => {
    spyOn(window, 'confirm').and.returnValue(false);
    const fixture = TestBed.createComponent(Produtos);
    fixture.detectChanges();

    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('[aria-label="Excluir Air fryer 4L"]')
      ?.click();
    fixture.detectChanges();

    expect(window.confirm).toHaveBeenCalled();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Air fryer 4L');
  });

  it('deve excluir o produto após confirmação', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    const fixture = TestBed.createComponent(Produtos);
    fixture.detectChanges();

    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('[aria-label="Excluir Air fryer 4L"]')
      ?.click();
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).not.toContain('Air fryer 4L');
  });
});
