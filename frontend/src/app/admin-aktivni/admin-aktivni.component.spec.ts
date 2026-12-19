import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminAktivniComponent } from './admin-aktivni.component';

describe('AdminAktivniComponent', () => {
  let component: AdminAktivniComponent;
  let fixture: ComponentFixture<AdminAktivniComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAktivniComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminAktivniComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
