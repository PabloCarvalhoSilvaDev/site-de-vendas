import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { Produto, ProdutosCatalogoService } from '../data-access/produtos-catalogo.service';

@Component({
  selector: 'app-produto-formulario',
  imports: [Button, ReactiveFormsModule, RouterLink],
  templateUrl: './produto-formulario.html',
  styleUrl: './produto-formulario.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProdutoFormulario {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly rota = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly catalogo = inject(ProdutosCatalogoService);

  readonly modoEdicao = signal(false);
  readonly id = signal('');
  readonly produtoNaoEncontrado = signal(false);

  readonly formulario = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(2)]],
    sku: ['', Validators.required],
    preco: [0, [Validators.required, Validators.min(0.01)]],
    estoque: [0, [Validators.required, Validators.min(0), Validators.pattern(/^\d+$/)]],
    categoria: ['', Validators.required],
    descricao: [''],
  });

  constructor() {
    const idProduto = this.rota.snapshot.paramMap.get('id');

    if (!idProduto) {
      this.id.set(this.catalogo.gerarId());
      return;
    }

    this.modoEdicao.set(true);
    const produto = this.catalogo.buscarPorId(idProduto);

    if (!produto) {
      this.produtoNaoEncontrado.set(true);
      return;
    }

    this.id.set(produto.id);
    this.formulario.patchValue(produto);
  }

  salvar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const produto: Produto = {
      id: this.id(),
      ...this.formulario.getRawValue(),
    };

    if (this.modoEdicao()) {
      if (!this.catalogo.atualizar(produto)) {
        this.produtoNaoEncontrado.set(true);
        return;
      }
    } else {
      this.catalogo.criar(produto);
    }

    void this.router.navigate(['/admin/produtos']);
  }
}
