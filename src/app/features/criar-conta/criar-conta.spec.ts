import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CriarConta } from './criar-conta';

describe('CriarConta', () => {
  let component: CriarConta;
  let fixture: ComponentFixture<CriarConta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CriarConta],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CriarConta);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });
});
