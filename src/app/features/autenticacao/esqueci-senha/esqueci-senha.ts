import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { LayoutAutenticacao } from '../../../shared/layout-autenticacao/layout-autenticacao';

@Component({
  selector: 'app-esqueci-senha',
  imports: [LayoutAutenticacao, ReactiveFormsModule, RouterLink, InputText, Button],
  templateUrl: './esqueci-senha.html',
  styleUrl: './esqueci-senha.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EsqueciSenha {
  private readonly fb = inject(NonNullableFormBuilder);

  readonly formulario = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  aoEnviar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
  }
}
