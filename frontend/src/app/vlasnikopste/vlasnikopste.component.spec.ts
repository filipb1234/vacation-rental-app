import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VlasnikopsteComponent } from './vlasnikopste.component';

describe('VlasnikopsteComponent', () => {
  let component: VlasnikopsteComponent;
  let fixture: ComponentFixture<VlasnikopsteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VlasnikopsteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VlasnikopsteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
