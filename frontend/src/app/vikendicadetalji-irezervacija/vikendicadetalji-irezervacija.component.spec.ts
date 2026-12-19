import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VikendicadetaljiIRezervacijaComponent } from './vikendicadetalji-irezervacija.component';

describe('VikendicadetaljiIRezervacijaComponent', () => {
  let component: VikendicadetaljiIRezervacijaComponent;
  let fixture: ComponentFixture<VikendicadetaljiIRezervacijaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VikendicadetaljiIRezervacijaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VikendicadetaljiIRezervacijaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
