import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AdministradoresService } from '../administradores.service';
import { Administradores } from './administradores';

describe('Administradores', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Administradores],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('deve exibir os campos solicitados na tabela', () => {
    const fixture = TestBed.createComponent(Administradores);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;
    const cabecalhos = Array.from(elemento.querySelectorAll('th')).map((cabecalho) =>
      cabecalho.textContent?.trim(),
    );

    expect(cabecalhos).toEqual(['ID', 'Nome', 'E-mail', 'Telefone', 'Data de cadastro', 'Ações']);
    expect(elemento.querySelector('app-tabela')).toBeTruthy();
    expect(elemento.textContent).toContain('Ana Martins');
    expect(elemento.textContent).toContain('Editar');
    expect(elemento.textContent).toContain('Excluir');
  });

  it('deve oferecer navegação para o cadastro de administrador', () => {
    const fixture = TestBed.createComponent(Administradores);
    fixture.detectChanges();

    const botao = (fixture.nativeElement as HTMLElement).querySelector(
      'p-button[routerLink="/admin/administradores/novo"]',
    );
    expect(botao).toBeTruthy();
  });

  it('deve filtrar administradores por nome, e-mail e telefone sem diferenciar maiúsculas ou pontuação', () => {
    const fixture = TestBed.createComponent(Administradores);
    const servico = TestBed.inject(AdministradoresService);
    const componente = fixture.componentInstance;

    servico.criar({
      nome: 'João da Silva',
      email: 'joao@example.com',
      telefone: '(31) 98765-4321',
      cpf: '123.456.789-00',
    });

    componente.atualizarBusca('JOAO');
    expect(componente.administradoresFiltrados().map((administrador) => administrador.id)).toEqual([
      '3',
    ]);

    componente.atualizarBusca('CARLOS.SOUZA@EXEMPLO.COM');
    expect(componente.administradoresFiltrados().map((administrador) => administrador.id)).toEqual([
      '2',
    ]);

    componente.atualizarBusca('21923456789');
    expect(componente.administradoresFiltrados().map((administrador) => administrador.id)).toEqual([
      '2',
    ]);

    componente.atualizarBusca('');
    expect(componente.administradoresFiltrados().length).toBe(3);
  });

  it('deve excluir um administrador após confirmação', () => {
    const fixture = TestBed.createComponent(Administradores);
    const administradorService = TestBed.inject(AdministradoresService);
    spyOn(window, 'confirm').and.returnValue(true);

    fixture.componentInstance.excluirAdministrador('1', 'Ana Martins');

    expect(administradorService.buscarPorId('1')).toBeUndefined();
    expect(window.confirm).toHaveBeenCalledWith('Deseja excluir o administrador "Ana Martins"?');
  });
});
