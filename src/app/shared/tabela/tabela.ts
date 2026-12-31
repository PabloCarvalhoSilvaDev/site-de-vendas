import {
  ChangeDetectionStrategy,
  Component,
  contentChildren,
  Directive,
  input,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { TemplateRef, inject } from '@angular/core';

export type ValorTabela = string | number | boolean | null | undefined;

export interface LinhaTabela {
  id: string;
  [campo: string]: ValorTabela;
}

export interface ColunaTabela {
  campo: string;
  titulo: string;
  formato?: 'texto' | 'moeda';
  alinhamento?: 'left' | 'center' | 'right';
  largura?: string;
}

export interface ContextoCelulaTabela {
  $implicit: LinhaTabela;
  valor: ValorTabela;
}

@Directive({
  selector: 'ng-template[appTabelaCelula]',
  standalone: true,
})
export class TemplateCelulaTabela {
  readonly campo = input.required<string>({ alias: 'appTabelaCelula' });
  readonly template = inject(TemplateRef<ContextoCelulaTabela>);
}

@Component({
  selector: 'app-tabela',
  imports: [NgTemplateOutlet],
  templateUrl: './tabela.html',
  styleUrl: './tabela.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tabela {
  readonly colunas = input.required<ColunaTabela[]>();
  readonly linhas = input.required<LinhaTabela[]>();
  readonly mensagemVazia = input('Nenhum dado para exibir.');
  readonly rodape = input<string | null>(null);

  protected readonly templatesCelula = contentChildren(TemplateCelulaTabela);

  private readonly formatadorMoeda = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  valorFormatado(linha: LinhaTabela, coluna: ColunaTabela): ValorTabela | string {
    const valor = linha[coluna.campo];

    if (coluna.formato === 'moeda' && typeof valor === 'number') {
      return this.formatadorMoeda.format(valor);
    }

    return valor;
  }

  templateCelula(campo: string): TemplateRef<ContextoCelulaTabela> | null {
    return this.templatesCelula().find((template) => template.campo() === campo)?.template ?? null;
  }
}
