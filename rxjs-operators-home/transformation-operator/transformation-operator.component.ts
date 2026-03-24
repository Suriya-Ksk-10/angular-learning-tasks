import { Component, OnInit } from '@angular/core';
import { window, windowCount, windowTime, windowToggle, windowWhen } from 'rxjs/operators';
import { EMPTY, Subject, Subscription, buffer, bufferCount, bufferTime, bufferToggle, bufferWhen, concatMap, concatMapTo, delay, exhaustMap, expand, fromEvent, groupBy, interval, map, mapTo, mergeMap, mergeMapTo, mergeScan, of, pairwise, partition, pluck, scan, switchMap, switchMapTo, take, toArray } from 'rxjs';

@Component({
  selector: 'app-transformation-operator',
  templateUrl: './transformation-operator.component.html',
  styleUrls: ['./transformation-operator.component.scss']
})
export class TransformationOperatorComponent {


  bufferedValues: any[] = [];
  bufferedValuesTwo: any[] = [];
  concatMapResult: any = '';
  concatMapToResult: any = '';
  exhaustResult: any = '';
  exhaustMapResult: any = '';
  expandResult: any[] = [];
  groupByResult: { key: any; values: any[] }[] = [];
  mapResult: any = '';
  mapToResult: any = '';
  mergeMapResult: any = '';
  mergeMapToResult: any = '';
  mergeScanResult: any = '';
  pairwiseResult: any[] = [];
  partitionResult: any[] = [[], []];
  pluckResult: any = '';
  scanResult: any = '';
  switchScanResult: any = '';
  switchMapResult: any = '';
  switchMapToResult: any = '';
  windowResult: any = '';
  windowCountResult: any[] = [];
  windowTimeResult: any[] = [];
  windowToggleResult: any[] = [];
  windowWhenResult: any[] = [];

  //buffer
  startBufferSample() {
    const source$ = interval(1000);
    const trigger$ = interval(3000);

    source$.pipe(buffer(trigger$)).subscribe((bufferedItems) => {
      this.bufferedValues = bufferedItems;
    });
  }
  //bufferTime
  startBufferTime() {
    const source$ = interval(1000);

    source$.pipe(bufferTime(3000)).subscribe((bufferedItems) => {
      this.bufferedValues = bufferedItems;
    });
  }



  startBufferCount() {
    const source$ = interval(1000);

    source$.pipe(bufferCount(3)).subscribe((bufferedItems) => {
      this.bufferedValuesTwo.push(bufferedItems);
    });
  }

  startBufferToggle() {
    const source$ = interval(1000);
    const toggle$ = fromEvent(document, 'click');

    source$.pipe(bufferToggle(toggle$, () => interval(2000))).subscribe((bufferedItems) => {
      this.bufferedValuesTwo.push(bufferedItems);
    });
  }

  startBufferWhen() {
    const source$ = interval(1000);
    const trigger$ = interval(3000);

    source$.pipe(bufferWhen(() => trigger$)).subscribe((bufferedItems) => {
      this.bufferedValuesTwo.push(bufferedItems);
    });
  }
  startConcatMap() {
    const source$ = interval(1000);

    source$
      .pipe(
        concatMap((value) => {
          // Simulate an async operation
          return of(`ConcatMap: ${value}`).pipe(delay(1000));
        })
      )
      .subscribe((result) => {
        this.concatMapResult = result;
      });
  }

  startConcatMapTo() {
    const source$ = interval(1000);
    const inner$ = of('ConcatMapTo Result');

    source$
      .pipe(concatMapTo(inner$))
      .subscribe((result) => {
        this.concatMapToResult = result;
      });
  }
  startExhaust() {
    const source$ = interval(1000);

    source$
      .pipe(
        exhaustMap(() => {
          // Simulate an async operation
          return of(`Exhaust: ${Date.now()}`).pipe(delay(2000));
        })
      )
      .subscribe((result) => {
        this.exhaustResult = result;
      });
  }

  startExhaustMap() {
    const source$ = interval(1000);

    source$
      .pipe(
        exhaustMap(() => {
          // Simulate an async operation
          return of(`ExhaustMap: ${Date.now()}`).pipe(delay(2000));
        })
      )
      .subscribe((result) => {
        this.exhaustMapResult = result;
      });
  }


  startExpand() {
    const source$ = of(1);

    source$
      .pipe(
        expand((value) => {
          if (value < 4) {
            return of(value + 1);
          } else {
            return EMPTY;
          }
        })
      )
      .subscribe((result) => {
        this.expandResult.push(result);
      });
  }





  startGroupBy() {
    const data = [
      { name: 'suriya', age: 25 },
      { name: 'jagan', age: 30 },
      { name: 'abi', age: 25 },
      { name: 'jagadesh', age: 35 }
    ];

    of(...data)
      .pipe(
        groupBy((item) => item.name),
        mergeMap((group) => group.pipe(toArray()))
      )
      .subscribe((group) => {
        this.groupByResult.push({ key: group[0].name, values: group });
      });
  }
  startMap() {
    interval(1000)
      .pipe(
        map((value) => value * 2)
      )
      .subscribe((result) => {
        this.mapResult = result;
      });
  }
  startMapTo() {
    interval(1000)
      .pipe(
        take(5), // Take only 5 emissions for demonstration
        mapTo('Mapped Value')
        //map(() => 'Mapped Value')
      )
      .subscribe((result) => {
        this.mapToResult = result;
      });
  }

  startMergeMap() {
    interval(1000)
      .pipe(
        take(5),
        mergeMap((value) => of(`Value: ${value}`))
      )
      .subscribe((result) => {
        this.mergeMapResult = result;
      });
  }
  startMergeMapTo() {
    interval(1000)
      .pipe(
        take(5),
       //mergeMapTo(of('Merged Value'))
       mergeMap(() => of('Merged Value'))
      )
      .subscribe((result) => {
        this.mergeMapToResult = result;
      });
  }

  startMergeScan() {
    interval(1000)
      .pipe(
        take(5),
        mergeScan(async (accumulator, value) => accumulator + value, 0)
      )
      .subscribe((result) => {
        this.mergeScanResult = result;
      });
  }
  startPairwise() {
    interval(1000)
      .pipe(
        take(5),
        pairwise()
      )
      .subscribe((result) => {
        this.pairwiseResult.push(result);
      });
  }

  startPartition() {
    const numbers = of(1, -2, 3, -4, 5);

    const [positive, negative] = partition(numbers, (num) => num > 0);

    positive.subscribe((num) => this.partitionResult[0].push(num));
    negative.subscribe((num) => this.partitionResult[1].push(num));
  }

  startPluck() {
    const people = [
      { name: 'suriya', age: 25 },
      { name: 'jagan', age: 30 },
      { name: 'abi', age: 22 },
    ];

    of(...people)
      .pipe(
        map(person => person?.name)
      )
      .subscribe((name) => {
        this.pluckResult = name;
      });
  }

  startScan() {
    interval(1000)
      .pipe(
        take(5),
        scan((accumulator, value) => accumulator + value, 0)
      )
      .subscribe((result) => {
        this.scanResult = result;
      });
  }
  startSwitchScan() {
    interval(1000)
      .pipe(
        take(5),
        switchMap((value) => of(value * 2))
      )
      .subscribe((result) => {
        this.switchScanResult = result;
      });
  }
  startSwitchMap() {
    interval(1000)
      .pipe(
        take(5),
        switchMap((value) => of(`SwitchMap Result: ${value}`))
      )
      .subscribe((result) => {
        this.switchMapResult = result;
      });
  }

  startSwitchMapTo() {
    interval(1000)
      .pipe(
        take(5),
        switchMapTo(of('SwitchMapTo Result'))
      )
      .subscribe((result) => {
        this.switchMapToResult = result;
      });
  }

  startWindow() {
    interval(1000)
      .pipe(
        take(10),
        window(interval(3000)), // Create a new window every 3 seconds
      )
      .subscribe((windowObservable) => {
        windowObservable.subscribe((value) => {
          this.windowResult = value;
        });
      });
  }
  startWindowCount() {
    interval(1000)
      .pipe(
        take(10),
        windowCount(3), // Create a new window every 3 emissions
      )
      .subscribe((windowObservable) => {
        windowObservable.subscribe((value) => {
          this.windowCountResult.push(value);
        });
      });
  }
  startWindowTime() {
    interval(1000)
      .pipe(
        take(10),
        windowTime(3000), // Create a new window every 3 seconds
      )
      .subscribe((windowObservable) => {
        windowObservable.subscribe((value) => {
          this.windowTimeResult.push(value);
        });
      });
  }
  private openingSubject = new Subject<void>();
  private closingSubject = new Subject<void>();

  startWindowToggle() {
    interval(1000)
      .pipe(
        take(10),
        windowToggle(this.openingSubject, () => this.closingSubject),
      )
      .subscribe((windowObservable) => {
        windowObservable.subscribe((value) => {
          this.windowToggleResult.push(value);
        });
      });

    // Open and close windows using the opening and closing subjects
    setTimeout(() => this.openingSubject.next(), 2000); // Open a window after 2 seconds
    setTimeout(() => this.closingSubject.next(), 5000); // Close the window after 5 seconds
    setTimeout(() => this.openingSubject.next(), 7000); // Open another window after 7 seconds
  }

  startWindowWhen() {
    interval(1000)
      .pipe(
        take(10),
        windowWhen(() => this.openingSubject),
      )
      .subscribe((windowObservable) => {
        windowObservable.subscribe((value) => {
          this.windowWhenResult.push(value);
        });
      });

    // Open windows using the opening subject
    setTimeout(() => this.openingSubject.next(), 2000); // Open a window after 2 seconds
    setTimeout(() => this.openingSubject.next(), 7000); // Open another window after 7 seconds
  }
}


