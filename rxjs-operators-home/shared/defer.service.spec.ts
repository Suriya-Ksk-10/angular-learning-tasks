import { TestBed } from '@angular/core/testing';

import { DeferService } from './defer.service';

describe('DeferService', () => {
  let service: DeferService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeferService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
