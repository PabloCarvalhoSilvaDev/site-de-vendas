import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { Password } from 'primeng/password';
import { LayoutAutenticacao } from '../../../shared/layout-autenticacao/layout-autenticacao';

function validarSenhasIguais(grupo: AbstractControl): ValidationErrors | null {
  const senha = grupo.get('senha')?.value;
  const confirmarSenha = grupo.get('confirmarSenha')?.value;
  if (senha && confirmarSenha && senha !== confirmarSenha) {
    return { senhasDiferentes: true };
  }
  return null;
}

@Component({
  selector: 'app-criar-conta',
  imports: [LayoutAutenticacao, ReactiveFormsModule, RouterLink, InputText, Password, Button],
  templateUrl: './criar-conta.html',
  styleUrl: './criar-conta.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CriarConta {
  private readonly fb = inject(NonNullableFormBuilder);

  readonly formulario = this.fb.group(
    {
      nomeCompleto: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      cpf: ['', [Validators.required]],
      telefone: ['', [Validators.required]],
      senha: ['', [Validators.required, Validators.minLength(6)]],
      confirmarSenha: ['', [Validators.required]],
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
