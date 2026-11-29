import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ObrasPage } from './obras-page';

describe('ObrasPage', () => {
  let component: ObrasPage;
  let fixture: ComponentFixture<ObrasPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObrasPage],
    }).compileComponents();

    fixture = TestBed.createComponent(ObrasPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
