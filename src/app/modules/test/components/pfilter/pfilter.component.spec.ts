import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PfilterComponent } from './pfilter.component';

describe('PfilterComponent', () => {
  let component: PfilterComponent;
  let fixture: ComponentFixture<PfilterComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PfilterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PfilterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
