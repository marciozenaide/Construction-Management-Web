import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TarefaPage } from './tarefa-page';

describe('TarefaPage', () => {
  let component: TarefaPage;
  let fixture: ComponentFixture<TarefaPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarefaPage],
    }).compileComponents();

    fixture = TestBed.createComponent(TarefaPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
