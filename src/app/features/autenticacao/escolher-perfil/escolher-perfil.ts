import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { AutenticacaoService } from '../../../core/auth/autenticacao.service';

@Component({
  selector: 'app-escolher-perfil',
  imports: [RouterLink, Button],
  templateUrl: './escolher-perfil.html',
  styleUrl: './escolher-perfil.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EscolherPerfil {
  private readonly auth = inject(AutenticacaoService);

  sair(): void {
    this.auth.estaAutenticado.set(false);
    this.auth.perfis.set([]);
  }
}
