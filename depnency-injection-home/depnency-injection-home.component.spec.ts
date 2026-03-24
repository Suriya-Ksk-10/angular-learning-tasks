import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepnencyInjectionHomeComponent } from './depnency-injection-home.component';

describe('DepnencyInjectionHomeComponent', () => {
  let component: DepnencyInjectionHomeComponent;
  let fixture: ComponentFixture<DepnencyInjectionHomeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DepnencyInjectionHomeComponent]
    });
    fixture = TestBed.createComponent(DepnencyInjectionHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
