import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, BehaviorSubject, ReplaySubject, AsyncSubject } from 'rxjs';

@Component({
  selector: 'app-subjects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './subjects.component.html',
  styleUrl: './subjects.component.css'
})
export class SubjectsComponent implements OnInit, OnDestroy {
  // Subject examples
  private subject = new Subject<string>();
  private behaviorSubject = new BehaviorSubject<string>('Initial Value');
  private replaySubject = new ReplaySubject<string>(3);
  private asyncSubject = new AsyncSubject<string>();
  
  // Display values
  subjectValues: string[] = [];
  behaviorSubjectValues: string[] = [];
  replaySubjectValues: string[] = [];
  asyncSubjectValues: string[] = [];
  
  // Current values
  currentBehaviorValue: string = 'Initial Value';
  currentReplayValue: string = '';
  currentAsyncValue: string = '';
  
  // Input values
  subjectInput: string = '';
  behaviorInput: string = '';
  replayInput: string = '';
  asyncInput: string = '';
  
  private subscriptions: any[] = [];

  ngOnInit() {
    this.setupSubscriptions();
  }

  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  setupSubscriptions() {
    // Subject subscription
    const subjectSub = this.subject.subscribe(value => {
      this.subjectValues.push(value);
    });
    this.subscriptions.push(subjectSub);

    // BehaviorSubject subscription
    const behaviorSub = this.behaviorSubject.subscribe(value => {
      this.behaviorSubjectValues.push(value);
      this.currentBehaviorValue = value;
    });
    this.subscriptions.push(behaviorSub);

    // ReplaySubject subscription
    const replaySub = this.replaySubject.subscribe(value => {
      this.replaySubjectValues.push(value);
      this.currentReplayValue = value;
    });
    this.subscriptions.push(replaySub);

    // AsyncSubject subscription
    const asyncSub = this.asyncSubject.subscribe(value => {
      this.asyncSubjectValues.push(value);
      this.currentAsyncValue = value;
    });
    this.subscriptions.push(asyncSub);
  }

  // Subject methods
  emitSubject() {
    if (this.subjectInput.trim()) {
      this.subject.next(this.subjectInput);
      this.subjectInput = '';
    }
  }

  // BehaviorSubject methods
  emitBehaviorSubject() {
    if (this.behaviorInput.trim()) {
      this.behaviorSubject.next(this.behaviorInput);
      this.behaviorInput = '';
    }
  }

  getBehaviorSubjectValue() {
    this.currentBehaviorValue = this.behaviorSubject.value;
  }

  // ReplaySubject methods
  emitReplaySubject() {
    if (this.replayInput.trim()) {
      this.replaySubject.next(this.replayInput);
      this.replayInput = '';
    }
  }

  completeReplaySubject() {
    this.replaySubject.complete();
  }

  // AsyncSubject methods
  emitAsyncSubject() {
    if (this.asyncInput.trim()) {
      this.asyncSubject.next(this.asyncInput);
      this.asyncInput = '';
    }
  }

  completeAsyncSubject() {
    this.asyncSubject.complete();
  }

  // Clear methods
  clearSubjectValues() {
    this.subjectValues = [];
  }

  clearBehaviorSubjectValues() {
    this.behaviorSubjectValues = [];
  }

  clearReplaySubjectValues() {
    this.replaySubjectValues = [];
  }

  clearAsyncSubjectValues() {
    this.asyncSubjectValues = [];
  }

  clearAllValues() {
    this.clearSubjectValues();
    this.clearBehaviorSubjectValues();
    this.clearReplaySubjectValues();
    this.clearAsyncSubjectValues();
  }

  // Demo methods
  demonstrateSubject() {
    const demoSubject = new Subject<number>();
    
    // Subscribe before emitting
    demoSubject.subscribe(value => {
      console.log('Subject value:', value);
    });
    
    // Emit values
    demoSubject.next(1);
    demoSubject.next(2);
    demoSubject.next(3);
    
    // Subscribe after emitting (won't receive previous values)
    demoSubject.subscribe(value => {
      console.log('Late subscriber:', value);
    });
    
    demoSubject.next(4);
  }

  demonstrateBehaviorSubject() {
    const demoBehaviorSubject = new BehaviorSubject<number>(0);
    
    // Subscribe and get current value
    demoBehaviorSubject.subscribe(value => {
      console.log('BehaviorSubject value:', value);
    });
    
    // Emit new values
    demoBehaviorSubject.next(1);
    demoBehaviorSubject.next(2);
    
    // Subscribe late and get last emitted value
    demoBehaviorSubject.subscribe(value => {
      console.log('Late BehaviorSubject subscriber:', value);
    });
  }

  demonstrateReplaySubject() {
    const demoReplaySubject = new ReplaySubject<number>(2);
    
    // Emit values
    demoReplaySubject.next(1);
    demoReplaySubject.next(2);
    demoReplaySubject.next(3);
    
    // Subscribe and get replayed values
    demoReplaySubject.subscribe(value => {
      console.log('ReplaySubject value:', value);
    });
  }

  demonstrateAsyncSubject() {
    const demoAsyncSubject = new AsyncSubject<number>();
    
    // Subscribe before completion
    demoAsyncSubject.subscribe(value => {
      console.log('AsyncSubject value:', value);
    });
    
    // Emit values
    demoAsyncSubject.next(1);
    demoAsyncSubject.next(2);
    demoAsyncSubject.next(3);
    
    // Complete to emit last value
    demoAsyncSubject.complete();
  }
}
