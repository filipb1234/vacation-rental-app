import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TuristaopsteComponent } from './turistaopste.component';

describe('TuristaopsteComponent', () => {
  let component: TuristaopsteComponent;
  let fixture: ComponentFixture<TuristaopsteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TuristaopsteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TuristaopsteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
