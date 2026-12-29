import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NovaSenha } from './nova-senha';

describe('NovaSenha', () => {
  let component: NovaSenha;
  let fixture: ComponentFixture<NovaSenha>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NovaSenha],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(NovaSenha);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });
});
