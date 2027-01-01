import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-campo-busca',
  templateUrl: './campo-busca.html',
  styleUrl: './campo-busca.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CampoBusca {
  readonly rotulo = input.required<string>();
  readonly placeholder = input('Buscar...');
  readonly valor = model('');
  readonly buscaAlterada = output<string>();

  private readonly termosDigitados = new Subject<string>();

  constructor() {
    this.termosDigitados
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntilDestroyed())
      .subscribe((termo) => this.buscaAlterada.emit(termo));
  }

  aoDigitar(evento: Event): void {
    const valor = (evento.target as HTMLInputElement).value;
    this.valor.set(valor);
    this.termosDigitados.next(valor);
  }

  limpar(campo: HTMLInputElement): void {
    this.valor.set('');
    this.termosDigitados.next('');
    campo.focus();
  }
}
