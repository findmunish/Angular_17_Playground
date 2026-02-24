import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, of, interval, timer, fromEvent, combineLatest, forkJoin, race } from 'rxjs';
import { map, take, delay, startWith, catchError } from 'rxjs/operators';

@Component({
  selector: 'app-async-examples',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './async-examples.component.html',
  styleUrl: './async-examples.component.css'
})
export class AsyncExamplesComponent implements OnInit, OnDestroy {
  // Async data
  asyncData$ = of('Async Data').pipe(delay(1000));
  intervalData$ = interval(1000).pipe(take(5));
  timerData$ = timer(2000, 1000).pipe(take(3));
  
  // Current values
  asyncValue: string = '';
  intervalValues: number[] = [];
  timerValues: number[] = [];
  
  // Combination examples
  combinedValues: any[] = [];
  forkedValues: any[] = [];
  raceValues: any[] = [];
  
  // Real-time data
  realTimeData: number = 0;
  mousePosition = { x: 0, y: 0 };
  
  // Search functionality
  searchTerm = '';
  searchResults: string[] = [];
  
  // Error handling
  errorMessage = '';
  retryCount = 0;
  
  private subscriptions: any[] = [];

  ngOnInit() {
    this.startRealTimeData();
    this.setupMouseTracking();
  }

  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  // Basic async operations
  loadAsyncData() {
    const sub = this.asyncData$.subscribe(value => {
      this.asyncValue = value;
    });
    this.subscriptions.push(sub);
  }

  startInterval() {
    const sub = this.intervalData$.subscribe(value => {
      this.intervalValues.push(value);
    });
    this.subscriptions.push(sub);
  }

  startTimer() {
    const sub = this.timerData$.subscribe(value => {
      this.timerValues.push(value);
    });
    this.subscriptions.push(sub);
  }

  // Real-time data
  startRealTimeData() {
    const sub = interval(1000).subscribe(value => {
      this.realTimeData = value;
    });
    this.subscriptions.push(sub);
  }

  // Mouse tracking
  setupMouseTracking() {
    const sub = fromEvent<MouseEvent>(document, 'mousemove').subscribe(event => {
      this.mousePosition = { x: event.clientX, y: event.clientY };
    });
    this.subscriptions.push(sub);
  }

  // Combination operators
  demonstrateCombineLatest() {
    const obs1$ = of('A', 'B', 'C');
    const obs2$ = of(1, 2, 3);
    
    const sub = combineLatest([obs1$, obs2$]).subscribe(([letter, number]) => {
      this.combinedValues.push({ letter, number });
    });
    this.subscriptions.push(sub);
  }

  demonstrateForkJoin() {
    const obs1$ = of('Result 1').pipe(delay(1000));
    const obs2$ = of('Result 2').pipe(delay(2000));
    const obs3$ = of('Result 3').pipe(delay(1500));
    
    const sub = forkJoin([obs1$, obs2$, obs3$]).subscribe(results => {
      this.forkedValues = results;
    });
    this.subscriptions.push(sub);
  }

  demonstrateRace() {
    const obs1$ = of('Fast').pipe(delay(500));
    const obs2$ = of('Slow').pipe(delay(2000));
    const obs3$ = of('Medium').pipe(delay(1000));
    
    const sub = race([obs1$, obs2$, obs3$]).subscribe(result => {
      this.raceValues.push(result);
    });
    this.subscriptions.push(sub);
  }

  // Search functionality
  searchItems() {
    if (!this.searchTerm.trim()) {
      this.searchResults = [];
      return;
    }
    
    const items = ['Angular', 'React', 'Vue', 'TypeScript', 'JavaScript', 'HTML', 'CSS'];
    const results = items.filter(item => 
      item.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    
    this.searchResults = results;
  }

  // Error handling
  demonstrateErrorHandling() {
    const errorObs$ = of(1, 2, 3).pipe(
      map(x => {
        if (x === 2) throw new Error('Error at 2');
        return x;
      }),
      catchError(error => {
        this.errorMessage = error.message;
        return of('Error handled');
      })
    );
    
    const sub = errorObs$.subscribe(value => {
      console.log('Error handling result:', value);
    });
    this.subscriptions.push(sub);
  }

  demonstrateRetry() {
    let attempts = 0;
    const retryObs$ = of(1, 2, 3).pipe(
      map(x => {
        attempts++;
        if (attempts < 3) throw new Error('Retry needed');
        return x;
      }),
      catchError(error => {
        this.retryCount = attempts;
        return of('Retry failed');
      })
    );
    
    const sub = retryObs$.subscribe(value => {
      console.log('Retry result:', value);
    });
    this.subscriptions.push(sub);
  }

  // Advanced async patterns
  demonstrateAsyncPipe() {
    // This would typically be used in templates with async pipe
    const asyncObs$ = of('Async Pipe Data').pipe(delay(1000));
    
    const sub = asyncObs$.subscribe(value => {
      console.log('Async pipe data:', value);
    });
    this.subscriptions.push(sub);
  }

  demonstrateStartWith() {
    const obs$ = of('B', 'C', 'D').pipe(
      startWith('A')
    );
    
    const sub = obs$.subscribe(value => {
      console.log('Start with result:', value);
    });
    this.subscriptions.push(sub);
  }

  // Clear methods
  clearAsyncValue() {
    this.asyncValue = '';
  }

  clearIntervalValues() {
    this.intervalValues = [];
  }

  clearTimerValues() {
    this.timerValues = [];
  }

  clearCombinedValues() {
    this.combinedValues = [];
  }

  clearForkedValues() {
    this.forkedValues = [];
  }

  clearRaceValues() {
    this.raceValues = [];
  }

  clearSearch() {
    this.searchResults = [];
    this.searchTerm = '';
  }

  clearAll() {
    this.clearAsyncValue();
    this.clearIntervalValues();
    this.clearTimerValues();
    this.clearCombinedValues();
    this.clearForkedValues();
    this.clearRaceValues();
    this.clearSearch();
    this.errorMessage = '';
    this.retryCount = 0;
  }

  // Demo methods
  demonstrateAsyncPatterns() {
    console.log('=== Async Patterns Demo ===');
    
    // Promise to Observable
    const promise = Promise.resolve('Promise resolved');
    const obsFromPromise$ = of(promise).pipe(
      map(p => p)
    );
    
    obsFromPromise$.subscribe(value => {
      console.log('Promise to Observable:', value);
    });
    
    // Observable to Promise
    const obs$ = of('Observable data');
    obs$.toPromise().then(value => {
      console.log('Observable to Promise:', value);
    });
  }

  demonstrateAsyncOperators() {
    console.log('=== Async Operators Demo ===');
    
    // Debounce example
    const debounceObs$ = of('A', 'B', 'C').pipe(
      delay(100)
    );
    
    debounceObs$.subscribe(value => {
      console.log('Debounced value:', value);
    });
    
    // Throttle example
    const throttleObs$ = interval(100).pipe(
      take(5)
    );
    
    throttleObs$.subscribe(value => {
      console.log('Throttled value:', value);
    });
  }
}
