import { TestBed } from '@angular/core/testing';

import { StringTokenOneService } from './string-token-one.service';

describe('StringTokenOneService', () => {
  let service: StringTokenOneService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StringTokenOneService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
