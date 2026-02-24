import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Observable, interval } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-chaining-pipes',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './chaining-pipes.component.html',
  styleUrl: './chaining-pipes.component.css'
})
export class ChainingPipesComponent {
  originalText = 'Hello Angular Pipes World!';
  currentDate = new Date();
  price = 1234.5678;
  
  complexObject = {
    name: 'John Doe',
    age: 30,
    address: {
      street: '123 Main St',
      city: 'New York',
      zipCode: '10001'
    },
    hobbies: ['reading', 'coding', 'gaming']
  };
  
  timer$: Observable<Date> = interval(1000).pipe(
    map(() => new Date())
  );
  
  // Interactive demo properties
  userInput = '';
  useUppercase = false;
  useLowercase = false;
  useTitlecase = false;
  useSlice = false;
  sliceStart = 0;
  sliceEnd = 10;
  
  getChainedResult(): string {
    let result = this.userInput;
    
    if (this.useUppercase) {
      result = result.toUpperCase();
    }
    
    if (this.useLowercase) {
      result = result.toLowerCase();
    }
    
    if (this.useTitlecase) {
      result = this.toTitleCase(result);
    }
    
    if (this.useSlice) {
      result = result.slice(this.sliceStart, this.sliceEnd);
    }
    
    return result;
  }
  
  private toTitleCase(str: string): string {
    return str.replace(/\w\S*/g, (txt) => 
      txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
    );
  }
}
