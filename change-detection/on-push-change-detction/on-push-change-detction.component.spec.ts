import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnPushChangeDetctionComponent } from './on-push-change-detction.component';

describe('OnPushChangeDetctionComponent', () => {
  let component: OnPushChangeDetctionComponent;
  let fixture: ComponentFixture<OnPushChangeDetctionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OnPushChangeDetctionComponent]
    });
    fixture = TestBed.createComponent(OnPushChangeDetctionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
