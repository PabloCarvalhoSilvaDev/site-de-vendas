import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EscolherPerfil } from './escolher-perfil';

describe('EscolherPerfil', () => {
  let component: EscolherPerfil;
  let fixture: ComponentFixture<EscolherPerfil>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EscolherPerfil],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(EscolherPerfil);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });
});
