import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Card } from 'primeng/card';

@Component({
  selector: 'app-layout-autenticacao',
  imports: [Card],
  templateUrl: './layout-autenticacao.html',
  styleUrl: './layout-autenticacao.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'layout-autenticacao',
  },
})
export class LayoutAutenticacao {
  readonly nomeMarca = input('Site de Vendas');
  readonly titulo = input('');
  readonly subtitulo = input('');
}
