import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Observable, catchError, empty, from, fromEvent, generate, iif, interval, of, range, throwError, timer } from 'rxjs';
import { ajax } from 'rxjs/ajax';
import { DeferService } from '../shared/defer.service';
@Component({
  selector: 'app-creating-operators',
  templateUrl: './creating-operators.component.html',
  styleUrls: ['./creating-operators.component.scss']
})


export class CreatingOperatorsComponent implements OnInit {


  emittedValues: number[] = [];
  data: any;
  loading: boolean = false;
  error: string = '';
  condition = true;
  message$!: Observable<string>;
  randomNumber: number | undefined;
  @ViewChild('myButton') buttonRef!: ElementRef;


  constructor(private randomNumberService: DeferService) {
    const observable = of(1, 2, 3, 4, 5);
    observable.subscribe(value => this.emittedValues.push(value));
  }
  ngOnInit(): void {
    //ajax
    this.loadData();
    //iif
    this.message$ = iif(
      () => this.condition,
      of('Condition is true'),
      of('Condition is false')
    );
  }

  //ajax 
  loadData() {
    this.loading = true;
    this.error = '';

    ajax.getJSON('https://jsonplaceholder.typicode.com/posts/1')
      .pipe(
        catchError((error) => {
          this.loading = false;
          this.error = 'An error occurred while fetching data.';
          return [];
        })
      )
      .subscribe((response) => {
        this.loading = false;
        this.data = response;
      });
  }
  //defer
  deferGenerateRandomNumber() {
    this.randomNumberService.getRandomNumber().subscribe((number: number | undefined) => {
      this.randomNumber = number;
    });
  }

  //empty
  start() {
    const emptyObservable = empty();
    emptyObservable.subscribe({
      complete: () => {
        console.log('Empty observable completed.');
      },
    });
  }
  //form
  startFrom() {
    const array = [1, 2, 3, 4, 5];
    const arrayObservable = from(array);
    arrayObservable.subscribe((value) => {
      console.log('Value:', value);
    });
  }

  //fromevent
  ngAfterViewInit() {
    const buttonClickObservable = fromEvent(this.buttonRef.nativeElement, 'click');
    buttonClickObservable.subscribe(() => {
      console.log('Button clicked');
    });
  }

  //range
  startRange(){
    const rangeObservable = range(1, 5); 
    rangeObservable.subscribe((value) => {
      console.log('Value:', value);
    });
  }

  //timer
  startTimer(){
    const timerObservable = timer(1000, 1000); // Emits after 1 second, then every 1 second
    timerObservable.subscribe((value) => {
      console.log('Value:', value);
    });
  }

  //throwError
  startError(){
    const errorObservable = throwError('This is an error message.');
    errorObservable.subscribe(
      () => {},
      (error) => {
        console.error('Error:', error);
      }
    );
  }

  startGenerate(){
    const generateObservable = generate(1, (x) => x <= 5, (x) => x + 1); // Generates values from 1 to 5
    generateObservable.subscribe((value) => {
      console.log('Value:', value);
    });
  }
  startInterval(){
    const intervalObservable = interval(1000); 
    intervalObservable.subscribe((value) => {
      console.log('Value:', value);
    });
  }
}
