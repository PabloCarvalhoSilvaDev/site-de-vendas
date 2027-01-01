import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter, Router } from '@angular/router';
import { AdministradoresService } from '../administradores.service';
import { NovoAdministrador } from './novo-administrador';

describe('NovoAdministrador', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NovoAdministrador],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('deve exigir dados válidos e confirmação igual de senha para habilitar o cadastro', () => {
    const fixture = TestBed.createComponent(NovoAdministrador);
    fixture.detectChanges();

    const botao = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
      'button[type="submit"]',
    );
    expect(botao?.disabled).toBeTrue();

    fixture.componentInstance.formulario.patchValue({
      nome: 'Joana Silva',
      cpf: '123.456.789-00',
      email: 'joana@example.com',
      telefone: '(11) 91234-5678',
      senha: 'senhaSegura123',
      confirmarSenha: 'senhaDiferente',
    });
    fixture.detectChanges();

    expect(botao?.disabled).toBeTrue();

    fixture.componentInstance.formulario.controls.confirmarSenha.setValue('senhaSegura123');
    fixture.detectChanges();

    expect(botao?.disabled).toBeFalse();
  });

  it('deve cadastrar os dados do administrador sem armazenar a senha', () => {
    const fixture = TestBed.createComponent(NovoAdministrador);
    const formulario = fixture.componentInstance.formulario;
    const servico = TestBed.inject(AdministradoresService);
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.resolveTo(true);

    formulario.patchValue({
      nome: 'Joana Silva',
      cpf: '123.456.789-00',
      email: 'joana@example.com',
      telefone: '(11) 91234-5678',
      senha: 'senhaSegura123',
      confirmarSenha: 'senhaSegura123',
    });
    fixture.componentInstance.salvar();

    const administrador = servico.administradores().at(-1);
    expect(administrador?.nome).toBe('Joana Silva');
    expect(administrador?.id).toBe('3');
    expect(administrador?.dataCadastro).toBeTruthy();
    expect('senha' in (administrador ?? {})).toBeFalse();
    expect(router.navigate).toHaveBeenCalledWith(['/admin/administradores']);
  });

  it('deve exibir senha no modo de edição e informar que a alteração ainda não é suportada', () => {
    TestBed.overrideProvider(ActivatedRoute, {
      useValue: {
        snapshot: {
          paramMap: {
            get: (chave: string) => (chave === 'id' ? '1' : null),
          },
        },
      },
    });

    const fixture = TestBed.createComponent(NovoAdministrador);
    const componente = fixture.componentInstance;
    const servico = TestBed.inject(AdministradoresService);

    fixture.detectChanges();
    expect(componente.modoEdicao).toBeTrue();
    expect(componente.formulario.controls.senha.valid).toBeTrue();
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('#administrador-senha'),
    ).toBeTruthy();

    componente.formulario.controls.senha.setValue('senhaNova123');
    componente.formulario.controls.confirmarSenha.setValue('senhaNova123');
    componente.salvar();

    expect(componente.erroAlteracaoSenhaIndisponivel).toBeTrue();
    expect(servico.buscarPorId('1')?.nome).toBe('Ana Martins');
  });
});
