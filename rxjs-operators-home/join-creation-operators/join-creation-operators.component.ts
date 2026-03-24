import { Component } from '@angular/core';
import { combineLatest, concat, concatMap, forkJoin, merge, of, race, zip } from 'rxjs';

@Component({
  selector: 'app-join-creation-operators',
  templateUrl: './join-creation-operators.component.html',
  styleUrls: ['./join-creation-operators.component.scss']
})
export class JoinCreationOperatorsComponent {
  inputValue1: string = '';
  inputValue2: string = '';
  combinedValue: string = '';
  concatenatedResponse: string = '';
  forkJoinedResponse: string = '';
  mergedData: string[] = [];
  numbers: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  evenNumbers: number[] = [];
  oddNumbers: number[] = [];

  raceWinner: string = '';
  zippedValues: string[] = [];


  //combine
  combineLatestInputs(): void {
    combineLatest([
      of(this.inputValue1),
      of(this.inputValue2)
    ]).subscribe(([value1, value2]) => {
      this.combinedValue = value1 + ' ' + value2;
    });
  }

  //concat
  concatRequests(): void {
    const request1$ = of('Response from Request 1').pipe(concatMap(val => of(val)));
    const request2$ = of('Response from Request 2').pipe(concatMap(val => of(val)));

    concat(request1$, request2$).subscribe(response => {
      this.concatenatedResponse = response;
    });
  }

  //forkJoin
  forkJoinRequests(): void {
    const request1$ = of('Response from Request 1');
    const request2$ = of('Response from Request 2');

    forkJoin([request1$, request2$]).subscribe(([response1, response2]) => {
      this.forkJoinedResponse = response1 + ' ' + response2;
    });
  }

  mergeStreams(): void {
    const stream1Observable = of('Data from Stream 1');
    const stream2Observable = of('Data from Stream 2');
  
    merge(stream1Observable, stream2Observable).subscribe(data => {
      this.mergedData.push(data);
    });
  }

  partitionNumbers(): void {
    const isEven = (num: number) => num % 2 === 0;
    const [evens, odds] = this.numbers.reduce(
      (result, num) => {
        result[isEven(num) ? 0 : 1].push(num);
        return result;
      },
      [[], []] as number[][]
    );
  
    this.evenNumbers = evens;
    this.oddNumbers = odds;
  }
  raceObservables(): void {
    const observable1$ = of('Observable 1').pipe(concatMap(val => of(val)));
    const observable2$ = of('Observable 2').pipe(concatMap(val => of(val)));
  
    race(observable1$, observable2$).subscribe(winner => {
      this.raceWinner = winner;
    });
  }

  // zip Example
  zipObservables(): void {
    const observable1$ = of('Value 1');
    const observable2$ = of('Value 2');
  
    zip(observable1$, observable2$).subscribe(([value1, value2]) => {
      this.zippedValues = [value1, value2];
    });
  }
}
