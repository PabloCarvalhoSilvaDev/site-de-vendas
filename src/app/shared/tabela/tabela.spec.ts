import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ColunaTabela, LinhaTabela, Tabela, TemplateCelulaTabela } from './tabela';

describe('Tabela', () => {
  const colunas: ColunaTabela[] = [
    { campo: 'nome', titulo: 'Nome' },
    { campo: 'preco', titulo: 'Preço', formato: 'moeda', alinhamento: 'right' },
  ];
  const linhas: LinhaTabela[] = [{ id: 'linha-1', nome: 'Produto de teste', preco: 20 }];

  @Component({
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [Tabela, TemplateCelulaTabela],
    template: `
      <app-tabela [colunas]="colunas" [linhas]="linhas">
        <ng-template appTabelaCelula="nome" let-linha>
          <strong class="nome-personalizado">{{ linha['nome'] }}</strong>
        </ng-template>
      </app-tabela>
    `,
  })
  class TabelaComTemplate {
    readonly colunas = [{ campo: 'nome', titulo: 'Produto' }];
    readonly linhas = [{ id: 'linha-1', nome: 'Produto customizado' }];
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tabela, TemplateCelulaTabela, TabelaComTemplate],
    }).compileComponents();
  });

  it('deve montar colunas e formatar valores de acordo com a configuração', () => {
    const fixture = TestBed.createComponent(Tabela);
    fixture.componentRef.setInput('colunas', colunas);
    fixture.componentRef.setInput('linhas', linhas);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;
    expect(
      Array.from(elemento.querySelectorAll('th')).map((celula) => celula.textContent?.trim()),
    ).toEqual(['Nome', 'Preço']);
    expect(elemento.textContent).toContain('Produto de teste');
    expect(elemento.textContent).toMatch(/R\$\s*20,00/);
    expect(elemento.querySelector('td[style*="right"]')).toBeTruthy();
  });

  it('deve aceitar um template personalizado para uma célula', () => {
    const fixture = TestBed.createComponent(TabelaComTemplate);
    fixture.detectChanges();

    expect(
      (fixture.nativeElement as HTMLElement).querySelector('.nome-personalizado')?.textContent,
    ).toContain('Produto customizado');
  });

  it('deve permitir personalizar a mensagem quando a tabela estiver vazia', () => {
    const fixture = TestBed.createComponent(Tabela);
    fixture.componentRef.setInput('colunas', colunas);
    fixture.componentRef.setInput('linhas', []);
    fixture.componentRef.setInput('mensagemVazia', 'Nenhum registro cadastrado.');
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'Nenhum registro cadastrado.',
    );
  });
});
