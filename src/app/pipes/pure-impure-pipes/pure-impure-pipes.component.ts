import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ImpureUppercasePipe } from './impure-uppercase.pipe';

@Component({
  selector: 'app-pure-impure-pipes',
  standalone: true,
  imports: [CommonModule, ImpureUppercasePipe],
  templateUrl: './pure-impure-pipes.component.html',
  styleUrl: './pure-impure-pipes.component.css'
})
export class PureImpurePipesComponent {
  text = 'Hello World';
  callCount = 0;
  
  updateText() {
    this.text = this.text === 'Hello World' ? 'Goodbye World' : 'Hello World';
  }
  
  triggerChangeDetection() {
    // This simulates change detection cycles
    this.callCount++;
  }
}
