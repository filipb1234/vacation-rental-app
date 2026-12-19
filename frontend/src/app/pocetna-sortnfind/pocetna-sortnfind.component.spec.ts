import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PocetnaSortnfindComponent } from './pocetna-sortnfind.component';

describe('PocetnaSortnfindComponent', () => {
  let component: PocetnaSortnfindComponent;
  let fixture: ComponentFixture<PocetnaSortnfindComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PocetnaSortnfindComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PocetnaSortnfindComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
