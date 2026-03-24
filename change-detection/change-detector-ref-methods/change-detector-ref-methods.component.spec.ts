import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChangeDetectorRefMethodsComponent } from './change-detector-ref-methods.component';

describe('ChangeDetectorRefMethodsComponent', () => {
  let component: ChangeDetectorRefMethodsComponent;
  let fixture: ComponentFixture<ChangeDetectorRefMethodsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ChangeDetectorRefMethodsComponent]
    });
    fixture = TestBed.createComponent(ChangeDetectorRefMethodsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
