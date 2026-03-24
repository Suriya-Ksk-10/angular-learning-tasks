import { TestBed } from '@angular/core/testing';

import { StringTokentwoService } from './string-tokentwo.service';

describe('StringTokentwoService', () => {
  let service: StringTokentwoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StringTokentwoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
