import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { CategoriasService, DadosCategoria } from '../categorias.service';

@Component({
  selector: 'app-categoria-formulario',
  imports: [Button, ReactiveFormsModule, RouterLink],
  templateUrl: './categoria-formulario.html',
  styleUrl: './categoria-formulario.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoriaFormulario {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly rota = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly servico = inject(CategoriasService);

  readonly id = this.rota.snapshot.paramMap.get('id');
  readonly modoEdicao = this.id !== null;
  private readonly categoriaExistente = this.id ? this.servico.buscarPorId(this.id) : undefined;
  readonly ehSubcategoria =
    this.rota.snapshot.data['tipoCategoria'] === 'subcategoria' ||
    (this.categoriaExistente !== undefined && this.categoriaExistente.categoriaPaiId !== null);
  readonly pais = this.servico
    .categorias()
    .filter((categoria) => categoria.categoriaPaiId === null);
  readonly titulo = this.modoEdicao
    ? this.ehSubcategoria
      ? 'Editar subcategoria'
      : 'Editar categoria'
    : this.ehSubcategoria
      ? 'Criar subcategoria'
      : 'Criar categoria';
  readonly naoEncontrada = this.modoEdicao && this.categoriaExistente === undefined;
  erroNomeDuplicado = false;

  readonly formulario = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(2)]],
    categoriaPaiId: [''],
  });

  constructor() {
    if (this.ehSubcategoria) {
      this.formulario.controls.categoriaPaiId.addValidators(Validators.required);
      this.formulario.controls.categoriaPaiId.updateValueAndValidity();
    }

    if (this.modoEdicao && !this.naoEncontrada) {
      const categoria = this.categoriaExistente!;
      this.formulario.patchValue({
        nome: categoria.nome,
        categoriaPaiId: categoria.categoriaPaiId ?? '',
      });
    } else if (this.ehSubcategoria) {
      const categoriaPaiId = this.rota.snapshot.queryParamMap.get('categoriaPaiId') ?? '';
      if (this.servico.categoriaPaiValida(categoriaPaiId)) {
        this.formulario.controls.categoriaPaiId.setValue(categoriaPaiId);
      }
    }
  }

  salvar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const nome = this.formulario.controls.nome.value.trim();
    const categoriaPaiId = this.ehSubcategoria ? this.formulario.controls.categoriaPaiId.value : '';
    const dados: DadosCategoria = {
      nome,
      categoriaPaiId: categoriaPaiId || null,
    };

    if (!this.servico.nomeDisponivel(nome, dados.categoriaPaiId, this.id ?? undefined)) {
      this.erroNomeDuplicado = true;
      return;
    }

    if (this.modoEdicao) {
      if (!this.servico.atualizar(this.id ?? '', dados)) {
        return;
      }
    } else {
      this.servico.criar(dados);
    }

    void this.router.navigate(['/admin/categorias']);
  }
}
