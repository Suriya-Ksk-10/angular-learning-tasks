import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentInjectorComponent } from './component-injector.component';

describe('ComponentInjectorComponent', () => {
  let component: ComponentInjectorComponent;
  let fixture: ComponentFixture<ComponentInjectorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ComponentInjectorComponent]
    });
    fixture = TestBed.createComponent(ComponentInjectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
