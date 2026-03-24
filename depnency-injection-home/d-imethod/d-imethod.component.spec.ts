import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DIMethodComponent } from './d-imethod.component';

describe('DIMethodComponent', () => {
  let component: DIMethodComponent;
  let fixture: ComponentFixture<DIMethodComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DIMethodComponent]
    });
    fixture = TestBed.createComponent(DIMethodComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
