import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PocetnaOpsteInformacijeComponent } from './pocetna-opste-informacije.component';

describe('PocetnaOpsteInformacijeComponent', () => {
  let component: PocetnaOpsteInformacijeComponent;
  let fixture: ComponentFixture<PocetnaOpsteInformacijeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PocetnaOpsteInformacijeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PocetnaOpsteInformacijeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
