import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TuristavikendiceComponent } from './turistavikendice.component';

describe('TuristavikendiceComponent', () => {
  let component: TuristavikendiceComponent;
  let fixture: ComponentFixture<TuristavikendiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TuristavikendiceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TuristavikendiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
