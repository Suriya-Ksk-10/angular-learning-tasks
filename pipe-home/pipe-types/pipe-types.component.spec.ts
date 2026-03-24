import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PipeTypesComponent } from './pipe-types.component';

describe('PipeTypesComponent', () => {
  let component: PipeTypesComponent;
  let fixture: ComponentFixture<PipeTypesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PipeTypesComponent]
    });
    fixture = TestBed.createComponent(PipeTypesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
