import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { CampoBusca } from './campo-busca';

describe('CampoBusca', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampoBusca],
    }).compileComponents();
  });

  it('deve emitir a busca depois que a digitação parar', fakeAsync(() => {
    const fixture = TestBed.createComponent(CampoBusca);
    fixture.componentRef.setInput('rotulo', 'Buscar produtos');
    fixture.detectChanges();

    const buscas: string[] = [];
    fixture.componentInstance.buscaAlterada.subscribe((termo) => buscas.push(termo));
    const campo = (fixture.nativeElement as HTMLElement).querySelector('input')!;
    campo.value = 'liquidificador';
    campo.dispatchEvent(new Event('input'));

    tick(299);
    expect(buscas).toEqual([]);
    tick(1);
    expect(buscas).toEqual(['liquidificador']);
  }));

  it('deve emitir busca vazia ao limpar o campo', fakeAsync(() => {
    const fixture = TestBed.createComponent(CampoBusca);
    fixture.componentRef.setInput('rotulo', 'Buscar produtos');
    fixture.detectChanges();

    const buscas: string[] = [];
    fixture.componentInstance.buscaAlterada.subscribe((termo) => buscas.push(termo));
    const elemento = fixture.nativeElement as HTMLElement;
    const campo = elemento.querySelector<HTMLInputElement>('input')!;
    campo.value = 'air fryer';
    campo.dispatchEvent(new Event('input'));
    tick(300);
    fixture.detectChanges();

    elemento.querySelector<HTMLButtonElement>('[aria-label="Limpar Buscar produtos"]')?.click();
    tick(300);

    expect(buscas).toEqual(['air fryer', '']);
  }));
});
