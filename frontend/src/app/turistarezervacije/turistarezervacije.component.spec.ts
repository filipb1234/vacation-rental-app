import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TuristarezervacijeComponent } from './turistarezervacije.component';

describe('TuristarezervacijeComponent', () => {
  let component: TuristarezervacijeComponent;
  let fixture: ComponentFixture<TuristarezervacijeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TuristarezervacijeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TuristarezervacijeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
