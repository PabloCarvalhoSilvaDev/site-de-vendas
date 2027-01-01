import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { Password } from 'primeng/password';
import { CabecalhoPagina } from '../../../../shared/cabecalho-pagina/cabecalho-pagina';
import { AdministradoresService } from '../administradores.service';

function validarSenhasIguais(grupo: AbstractControl): ValidationErrors | null {
  const senha = grupo.get('senha')?.value;
  const confirmarSenha = grupo.get('confirmarSenha')?.value;

  if (!senha && !confirmarSenha) {
    return null;
  }

  if (!senha || !confirmarSenha) {
    return { confirmarSenhaObrigatoria: true };
  }

  if (senha !== confirmarSenha) {
    return { senhasDiferentes: true };
  }

  return null;
}

@Component({
  selector: 'app-novo-administrador',
  imports: [Button, CabecalhoPagina, InputText, Password, ReactiveFormsModule, RouterLink],
  templateUrl: './novo-administrador.html',
  styleUrl: './novo-administrador.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NovoAdministrador {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly administradores = inject(AdministradoresService);

  readonly administradorId = this.route.snapshot.paramMap.get('id');
  readonly modoEdicao = this.administradorId !== null;
  administradorNaoEncontrado = false;
  erroAlteracaoSenhaIndisponivel = false;

  readonly formulario = this.fb.group(
    {
      nome: ['', [Validators.required, Validators.minLength(2)]],
      cpf: ['', [Validators.required, Validators.pattern(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/)]],
      email: ['', [Validators.required, Validators.email]],
      telefone: ['', Validators.required],
      senha: ['', [Validators.required, Validators.minLength(6)]],
      confirmarSenha: ['', Validators.required],
    },
    { validators: validarSenhasIguais },
  );

  constructor() {
    if (!this.administradorId) {
      return;
    }

    const administrador = this.administradores.buscarPorId(this.administradorId);

    if (!administrador) {
      this.administradorNaoEncontrado = true;
      return;
    }

    this.formulario.patchValue({
      nome: administrador.nome,
      cpf: administrador.cpf ?? '',
      email: administrador.email,
      telefone: administrador.telefone,
    });
    this.formulario.controls.cpf.removeValidators(Validators.required);
    this.formulario.controls.cpf.updateValueAndValidity();
    this.formulario.controls.senha.clearValidators();
    this.formulario.controls.senha.addValidators(Validators.minLength(6));
    this.formulario.controls.senha.updateValueAndValidity();
    this.formulario.controls.confirmarSenha.removeValidators(Validators.required);
    this.formulario.controls.confirmarSenha.updateValueAndValidity();
  }

  salvar(): void {
    this.erroAlteracaoSenhaIndisponivel = false;

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const { nome, cpf, email, telefone, senha } = this.formulario.getRawValue();
    const dados = { nome, cpf, email, telefone };

    if (this.administradorId) {
      if (senha) {
        this.erroAlteracaoSenhaIndisponivel = true;
        return;
      }

      if (!this.administradores.atualizar(this.administradorId, dados)) {
        this.administradorNaoEncontrado = true;
        return;
      }
    } else {
      this.administradores.criar(dados);
    }

    void this.router.navigate(['/admin/administradores']);
  }
}
