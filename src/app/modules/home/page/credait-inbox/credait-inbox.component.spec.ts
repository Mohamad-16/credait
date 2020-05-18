/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { CredaitInboxComponent } from './credait-inbox.component';

describe('CredaitInboxComponent', () => {
  let component: CredaitInboxComponent;
  let fixture: ComponentFixture<CredaitInboxComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CredaitInboxComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CredaitInboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
