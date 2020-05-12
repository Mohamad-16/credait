import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivateTokenfreedialogComponent } from './activatetokenfreedialog.component';

describe('ActivateTokenfreedialogComponent', () => {
  let component: ActivateTokenfreedialogComponent;
  let fixture: ComponentFixture<ActivateTokenfreedialogComponent>;

  beforeEach(async(() => {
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
