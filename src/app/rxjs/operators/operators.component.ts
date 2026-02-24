import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, of, interval, from } from 'rxjs';
import { 
  map, 
  filter, 
  take, 
  tap, 
  switchMap, 
  mergeMap, 
  concatMap, 
  debounceTime, 
  distinctUntilChanged, 
  startWith, 
  catchError, 
  retry,
  delay,
  throttleTime,
  scan,
  reduce
} from 'rxjs/operators';

@Component({
  selector: 'app-operators',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './operators.component.html',
  styleUrl: './operators.component.css'
})
export class OperatorsComponent implements OnInit, OnDestroy {
  // Transformation operators
  mapValues: number[] = [];
  filterValues: number[] = [];
  scanValues: number[] = [];
  
  // Filtering operators
  takeValues: number[] = [];
  distinctValues: string[] = [];
  
  // Utility operators
  tapValues: number[] = [];
  delayValues: number[] = [];
  
  // Error handling
  errorHandled: boolean = false;
  retryCount: number = 0;
  
  // Timing operators
  debounceValues: string[] = [];
  throttleValues: number[] = [];
  
  // Combination operators
  switchMapValues: any[] = [];
  mergeMapValues: any[] = [];
  concatMapValues: any[] = [];
  
  // Current input for debounce
  currentInput: string = '';
  
  private subscriptions: any[] = [];

  ngOnInit() {
    this.demonstrateOperators();
  }

  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  demonstrateOperators() {
    // Map operator
    const mapSub = of(1, 2, 3, 4, 5).pipe(
      map(x => x * 2)
    ).subscribe(value => {
      this.mapValues.push(value);
    });
    this.subscriptions.push(mapSub);

    // Filter operator
    const filterSub = of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10).pipe(
      filter(x => x % 2 === 0)
    ).subscribe(value => {
      this.filterValues.push(value);
    });
    this.subscriptions.push(filterSub);

    // Take operator
    const takeSub = interval(500).pipe(
      take(5)
    ).subscribe(value => {
      this.takeValues.push(value);
    });
    this.subscriptions.push(takeSub);

    // Tap operator
    const tapSub = of(1, 2, 3).pipe(
      tap(x => console.log('Tap:', x))
    ).subscribe(value => {
      this.tapValues.push(value);
    });
    this.subscriptions.push(tapSub);

    // Scan operator
    const scanSub = of(1, 2, 3, 4, 5).pipe(
      scan((acc, curr) => acc + curr, 0)
    ).subscribe(value => {
      this.scanValues.push(value);
    });
    this.subscriptions.push(scanSub);

    // Distinct operator
    const distinctSub = of('a', 'b', 'a', 'c', 'b', 'd').pipe(
      distinctUntilChanged()
    ).subscribe(value => {
      this.distinctValues.push(value);
    });
    this.subscriptions.push(distinctSub);
  }

  // Transformation operators
  demonstrateMap() {
    of(1, 2, 3, 4, 5).pipe(
      map(x => x * 3)
    ).subscribe(value => {
      console.log('Map result:', value);
    });
  }

  demonstrateFilter() {
    of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10).pipe(
      filter(x => x > 5)
    ).subscribe(value => {
      console.log('Filter result:', value);
    });
  }

  demonstrateScan() {
    of(1, 2, 3, 4, 5).pipe(
      scan((acc, curr) => acc + curr, 0)
    ).subscribe(value => {
      console.log('Scan result:', value);
    });
  }

  // Filtering operators
  demonstrateTake() {
    interval(1000).pipe(
      take(3)
    ).subscribe(value => {
      console.log('Take result:', value);
    });
  }

  demonstrateDistinct() {
    of('a', 'b', 'a', 'c', 'b', 'd').pipe(
      distinctUntilChanged()
    ).subscribe(value => {
      console.log('Distinct result:', value);
    });
  }

  // Utility operators
  demonstrateTap() {
    of(1, 2, 3).pipe(
      tap(x => console.log('Before:', x)),
      map(x => x * 2),
      tap(x => console.log('After:', x))
    ).subscribe();
  }

  demonstrateDelay() {
    of(1, 2, 3).pipe(
      delay(1000)
    ).subscribe(value => {
      console.log('Delayed result:', value);
    });
  }

  // Error handling
  demonstrateErrorHandling() {
    of(1, 2, 3).pipe(
      map(x => {
        if (x === 2) throw new Error('Error at 2');
        return x;
      }),
      catchError(error => {
        this.errorHandled = true;
        console.log('Error caught:', error.message);
        return of('Error handled');
      })
    ).subscribe();
  }

  demonstrateRetry() {
    let attempts = 0;
    of(1, 2, 3).pipe(
      map(x => {
        attempts++;
        if (attempts < 3) throw new Error('Retry needed');
        return x;
      }),
      retry(2),
      catchError(error => {
        this.retryCount = attempts;
        return of('Retry failed');
      })
    ).subscribe();
  }

  // Timing operators
  demonstrateDebounce() {
    // This would typically be used with input events
    of('a', 'b', 'c').pipe(
      debounceTime(100)
    ).subscribe(value => {
      this.debounceValues.push(value);
    });
  }

  demonstrateThrottle() {
    interval(100).pipe(
      throttleTime(1000),
      take(5)
    ).subscribe(value => {
      this.throttleValues.push(value);
    });
  }

  // Combination operators
  demonstrateSwitchMap() {
    of(1, 2, 3).pipe(
      switchMap(x => of(x * 2))
    ).subscribe(value => {
      this.switchMapValues.push(value);
    });
  }

  demonstrateMergeMap() {
    of(1, 2, 3).pipe(
      mergeMap(x => of(x * 2))
    ).subscribe(value => {
      this.mergeMapValues.push(value);
    });
  }

  demonstrateConcatMap() {
    of(1, 2, 3).pipe(
      concatMap(x => of(x * 2))
    ).subscribe(value => {
      this.concatMapValues.push(value);
    });
  }

  // Clear methods
  clearAllValues() {
    this.mapValues = [];
    this.filterValues = [];
    this.scanValues = [];
    this.takeValues = [];
    this.distinctValues = [];
    this.tapValues = [];
    this.delayValues = [];
    this.debounceValues = [];
    this.throttleValues = [];
    this.switchMapValues = [];
    this.mergeMapValues = [];
    this.concatMapValues = [];
    this.errorHandled = false;
    this.retryCount = 0;
  }

  // Input handling for debounce demo
  onInputChange(event: any) {
    this.currentInput = event.target.value;
    // In a real app, you'd debounce this input
  }
}
