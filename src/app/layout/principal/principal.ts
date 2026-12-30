import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AutenticacaoService } from '../../core/auth/autenticacao.service';
import { MenuLateral } from '../menu-lateral/menu-lateral';

@Component({
  selector: 'app-principal',
  imports: [RouterLink, RouterOutlet, MenuLateral],
  templateUrl: './principal.html',
  styleUrl: './principal.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Principal {
  private readonly auth = inject(AutenticacaoService);
  private readonly router = inject(Router);

  protected menuLateralAberto = true;
  protected readonly nomeUsuario = 'Pablo Carvalho Silva';

  protected alternarMenuLateral(): void {
    this.menuLateralAberto = !this.menuLateralAberto;
  }

  protected sair(): void {
    this.auth.estaAutenticado.set(false);
    this.auth.perfis.set([]);
    void this.router.navigate(['/login']);
  }
}
