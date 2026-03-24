import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MY_CUSTOM_TOKEN } from '../injectionToken';



@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ],
  providers: [
    { provide: MY_CUSTOM_TOKEN, useValue: 'My custom value' }
  ]
})
export class InjectionModule { }
