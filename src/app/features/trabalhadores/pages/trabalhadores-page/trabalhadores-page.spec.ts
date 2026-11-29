import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrabalhadoresPage } from './trabalhadores-page';

describe('TrabalhadoresPage', () => {
  let component: TrabalhadoresPage;
  let fixture: ComponentFixture<TrabalhadoresPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrabalhadoresPage],
    }).compileComponents();

    fixture = TestBed.createComponent(TrabalhadoresPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
