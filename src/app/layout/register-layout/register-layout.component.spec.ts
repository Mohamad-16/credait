import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RegisterLayoutComponent } from './register-layout.component';

describe('RegisterLayoutComponent', () => {
  let component: RegisterLayoutComponent;
  let fixture: ComponentFixture<RegisterLayoutComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RegisterLayoutComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RegisterLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
