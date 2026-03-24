import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatingOperatorsComponent } from './creating-operators.component';

describe('CreatingOperatorsComponent', () => {
  let component: CreatingOperatorsComponent;
  let fixture: ComponentFixture<CreatingOperatorsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreatingOperatorsComponent]
    });
    fixture = TestBed.createComponent(CreatingOperatorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
