/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { TraitMatrixService } from './trait-matrix.service';

describe('TraitMatrixService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TraitMatrixService]
    });
  });

  it('should ...', inject([TraitMatrixService], (service: TraitMatrixService) => {
    expect(service).toBeTruthy();
  }));
});
