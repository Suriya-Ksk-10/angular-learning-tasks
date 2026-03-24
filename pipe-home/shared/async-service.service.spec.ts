import { TestBed } from '@angular/core/testing';

import { AsyncServiceService } from './async-service.service';

describe('AsyncServiceService', () => {
  let service: AsyncServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AsyncServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
