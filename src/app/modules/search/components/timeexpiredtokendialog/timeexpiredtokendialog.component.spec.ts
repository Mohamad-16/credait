/* tslint:disable:no-unused-variable */
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';
import 'jasmine';

import { TimeExpiredTokenDialogComponent } from './timeexpiredtokendialog.component';

describe('TimeExpiredTokenDialogComponent', () => {
  let component: TimeExpiredTokenDialogComponent;
  let fixture: ComponentFixture<TimeExpiredTokenDialogComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ TimeExpiredTokenDialogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TimeExpiredTokenDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
