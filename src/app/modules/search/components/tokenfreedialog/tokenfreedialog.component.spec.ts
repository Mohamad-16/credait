import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { TokenfreedialogComponent } from './tokenfreedialog.component';

describe('TokenfreedialogComponent', () => {
  let component: TokenfreedialogComponent;
  let fixture: ComponentFixture<TokenfreedialogComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ TokenfreedialogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TokenfreedialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
