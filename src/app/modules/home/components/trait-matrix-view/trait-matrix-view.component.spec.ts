/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { TraitMatrixViewComponent } from './trait-matrix-view.component';

describe('TraitMatrixViewComponent', () => {
  let component: TraitMatrixViewComponent;
  let fixture: ComponentFixture<TraitMatrixViewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TraitMatrixViewComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TraitMatrixViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
