import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CredentialShowPopupComponent } from './credential-show-popup.component';
import 'jasmine';

describe('CredentialShowPopupComponent', () => {
  let component: CredentialShowPopupComponent;
  let fixture: ComponentFixture<CredentialShowPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CredentialShowPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CredentialShowPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
