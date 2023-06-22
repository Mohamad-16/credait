import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfilecreationCallbackComponent } from './profilecreation-callback.component';

describe('ProfilecreationCallbackComponent', () => {
  let component: ProfilecreationCallbackComponent;
  let fixture: ComponentFixture<ProfilecreationCallbackComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProfilecreationCallbackComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProfilecreationCallbackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
