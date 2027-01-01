import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { CampoBusca } from '../../../../shared/campo-busca/campo-busca';
import { ColunaTabela, Tabela, TemplateCelulaTabela } from '../../../../shared/tabela/tabela';
import { AdministradoresService } from '../administradores.service';

@Component({
  selector: 'app-administradores',
  imports: [Button, RouterLink, Tabela, TemplateCelulaTabela, CampoBusca],
  templateUrl: './administradores.html',
  styleUrl: './administradores.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Administradores {
  private readonly servico = inject(AdministradoresService);

  readonly administradores = this.servico.administradores;
  readonly termoBusca = signal('');
  readonly administradoresFiltrados = computed(() => {
    const termo = this.normalizarBusca(this.termoBusca().trim());

    if (!termo) {
      return this.administradores();
    }

    return this.administradores().filter((administrador) =>
      [administrador.id, administrador.nome, administrador.email, administrador.telefone].some(
        (valor) => this.normalizarBusca(valor).includes(termo),
      ),
    );
  });

  readonly colunas: ColunaTabela[] = [
    { campo: 'id', titulo: 'ID', largura: '5rem' },
    { campo: 'nome', titulo: 'Nome' },
    { campo: 'email', titulo: 'E-mail' },
    { campo: 'telefone', titulo: 'Telefone' },
    { campo: 'dataCadastro', titulo: 'Data de cadastro', largura: '12rem' },
    { campo: 'acoes', titulo: 'Ações', alinhamento: 'center', largura: '12rem' },
  ];

  private readonly formatadorData = new Intl.DateTimeFormat('pt-BR');

  formatarDataCadastro(valor: unknown): string {
    if (typeof valor !== 'string') {
      return '';
    }

    const data = new Date(valor);
    return Number.isNaN(data.getTime()) ? '' : this.formatadorData.format(data);
  }

  excluirAdministrador(id: unknown, nome: unknown): void {
    if (typeof id !== 'string' || typeof nome !== 'string') {
      return;
    }

    if (window.confirm(`Deseja excluir o administrador "${nome}"?`)) {
      this.servico.excluir(id);
    }
  }

  atualizarBusca(termo: string): void {
    this.termoBusca.set(termo);
  }

  private normalizarBusca(valor: string): string {
    return valor
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
  }
}
