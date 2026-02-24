import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, of, interval, from, fromEvent, timer, range, throwError } from 'rxjs';
import { take, map, filter, tap, catchError } from 'rxjs/operators';

@Component({
  selector: 'app-basic-observables',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './basic-observables.component.html',
  styleUrl: './basic-observables.component.css'
})
export class BasicObservablesComponent implements OnInit, OnDestroy {
  // Observable examples
  simpleObservable$ = of('Hello', 'World', 'RxJS');
  intervalObservable$ = interval(1000).pipe(take(10));
  rangeObservable$ = range(1, 10);
  timerObservable$ = timer(2000, 1000).pipe(take(5));
  
  // From examples
  arrayObservable$ = from([1, 2, 3, 4, 5]);
  promiseObservable$ = from(Promise.resolve('Promise resolved!'));
  
  // Error handling
  errorObservable$ = throwError(() => new Error('Something went wrong!'));
  
  // Current values
  currentValues: any[] = [];
  intervalValues: number[] = [];
  rangeValues: number[] = [];
  timerValues: number[] = [];
  arrayValues: number[] = [];
  promiseValue: string = '';
  errorMessage: string = '';
  
  // Subscription management
  private subscriptions: any[] = [];

  ngOnInit() {
    this.subscribeToObservables();
  }

  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  subscribeToObservables() {
    // Simple observable
    const sub1 = this.simpleObservable$.subscribe(value => {
      this.currentValues.push(value);
    });
    this.subscriptions.push(sub1);

    // Interval observable
    const sub2 = this.intervalObservable$.subscribe(value => {
      this.intervalValues.push(value);
    });
    this.subscriptions.push(sub2);

    // Range observable
    const sub3 = this.rangeObservable$.subscribe(value => {
      this.rangeValues.push(value);
    });
    this.subscriptions.push(sub3);

    // Timer observable
    const sub4 = this.timerObservable$.subscribe(value => {
      this.timerValues.push(value);
    });
    this.subscriptions.push(sub4);

    // Array observable
    const sub5 = this.arrayObservable$.subscribe(value => {
      this.arrayValues.push(value);
    });
    this.subscriptions.push(sub5);

    // Promise observable
    const sub6 = this.promiseObservable$.subscribe(value => {
      this.promiseValue = value;
    });
    this.subscriptions.push(sub6);

    // Error observable
    const sub7 = this.errorObservable$.pipe(
      catchError(error => {
        this.errorMessage = error.message;
        return of('Error handled');
      })
    ).subscribe();
    this.subscriptions.push(sub7);
  }

  // Manual subscription methods
  subscribeToSimple() {
    this.simpleObservable$.subscribe(value => {
      console.log('Simple Observable:', value);
    });
  }

  subscribeToInterval() {
    this.intervalObservable$.subscribe(value => {
      console.log('Interval Observable:', value);
    });
  }

  subscribeToRange() {
    this.rangeObservable$.subscribe(value => {
      console.log('Range Observable:', value);
    });
  }

  subscribeToTimer() {
    this.timerObservable$.subscribe(value => {
      console.log('Timer Observable:', value);
    });
  }

  subscribeToArray() {
    this.arrayObservable$.subscribe(value => {
      console.log('Array Observable:', value);
    });
  }

  subscribeToPromise() {
    this.promiseObservable$.subscribe(value => {
      console.log('Promise Observable:', value);
    });
  }

  subscribeToError() {
    this.errorObservable$.pipe(
      catchError(error => {
        console.error('Error Observable:', error.message);
        return of('Error handled');
      })
    ).subscribe();
  }

  // Clear methods
  clearValues() {
    this.currentValues = [];
    this.intervalValues = [];
    this.rangeValues = [];
    this.timerValues = [];
    this.arrayValues = [];
    this.promiseValue = '';
    this.errorMessage = '';
  }

  // Create new observables
  createNewObservable() {
    const newObservable$ = of('New', 'Observable', 'Created!');
    newObservable$.subscribe(value => {
      console.log('New Observable:', value);
    });
  }

  // Observable with operators
  createObservableWithOperators() {
    const observable$ = interval(500).pipe(
      take(5),
      map(x => x * 2),
      filter(x => x > 2),
      tap(x => console.log('Processed:', x))
    );

    observable$.subscribe(value => {
      console.log('Final value:', value);
    });
  }
}
