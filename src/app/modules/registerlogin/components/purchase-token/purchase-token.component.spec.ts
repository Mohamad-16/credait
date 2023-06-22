import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PurchaseTokenComponent } from './purchase-token.component';

describe('PurchaseTokenComponent', () => {
  let component: PurchaseTokenComponent;
  let fixture: ComponentFixture<PurchaseTokenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PurchaseTokenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PurchaseTokenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
