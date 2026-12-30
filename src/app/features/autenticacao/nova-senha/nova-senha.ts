import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { Password } from 'primeng/password';
import { LayoutAutenticacao } from '../../../shared/layout-autenticacao/layout-autenticacao';

function validarSenhasIguais(grupo: AbstractControl): ValidationErrors | null {
  const novaSenha = grupo.get('novaSenha')?.value;
  const confirmarNovaSenha = grupo.get('confirmarNovaSenha')?.value;
  if (novaSenha && confirmarNovaSenha && novaSenha !== confirmarNovaSenha) {
    return { senhasDiferentes: true };
  }
  return null;
}

@Component({
  selector: 'app-nova-senha',
  imports: [LayoutAutenticacao, ReactiveFormsModule, RouterLink, Password, Button],
  templateUrl: './nova-senha.html',
  styleUrl: './nova-senha.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NovaSenha {
  private readonly fb = inject(NonNullableFormBuilder);

  readonly linkInvalido = signal(false);

  readonly formulario = this.fb.group(
    {
      novaSenha: ['', [Validators.required, Validators.minLength(6)]],
      confirmarNovaSenha: ['', [Validators.required]],
    },
    { validators: validarSenhasIguais },
  );

  aoEnviar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
  }
}
