import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AutenticacaoService } from '../../core/auth/autenticacao.service';

@Component({
  selector: 'app-menu-lateral',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './menu-lateral.html',
  styleUrl: './menu-lateral.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuLateral {
  private readonly auth = inject(AutenticacaoService);
  private readonly router = inject(Router);

  protected sair(): void {
    this.auth.estaAutenticado.set(false);
    this.auth.perfis.set([]);
    void this.router.navigate(['/login']);
  }
}
