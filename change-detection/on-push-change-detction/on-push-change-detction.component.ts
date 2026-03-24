import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';

@Component({
  selector: 'app-on-push-change-detction',
  templateUrl: './on-push-change-detction.component.html',
  styleUrls: ['./on-push-change-detction.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OnPushChangeDetctionComponent {
  counter: number = 0;
  referenceArray: any[] = [this.counter];
  constructor(private cdr: ChangeDetectorRef) {} 
  incrementCounter() {
    this.counter++;
  }

  changeReference() {
    console.log('Changing reference...');
    this.referenceArray = [this.counter];
    this.cdr.markForCheck();
    console.log('Reference Array after change:', this.referenceArray);
  }
}
