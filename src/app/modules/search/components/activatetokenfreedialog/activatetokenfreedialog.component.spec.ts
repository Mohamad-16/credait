import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ActivateTokenfreedialogComponent } from './activatetokenfreedialog.component';

describe('ActivateTokenfreedialogComponent', () => {
  let component: ActivateTokenfreedialogComponent;
  let fixture: ComponentFixture<ActivateTokenfreedialogComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ActivateTokenfreedialogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ActivateTokenfreedialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
