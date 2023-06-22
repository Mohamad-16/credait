import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfilePurchaseComponent } from './profile-purchace.component';

describe('ProfilePurchaseComponent', () => {
  let component: ProfilePurchaseComponent;
  let fixture: ComponentFixture<ProfilePurchaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProfilePurchaseComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProfilePurchaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
