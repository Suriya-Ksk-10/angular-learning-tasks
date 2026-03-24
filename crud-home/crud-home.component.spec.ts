import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrudHomeComponent } from './crud-home.component';

describe('CrudHomeComponent', () => {
  let component: CrudHomeComponent;
  let fixture: ComponentFixture<CrudHomeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CrudHomeComponent]
    });
    fixture = TestBed.createComponent(CrudHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
