import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReversePipe } from './pipes/reverse.pipe';
import { CapitalizePipe } from './pipes/capitalize.pipe';
import { TruncatePipe } from './pipes/truncate.pipe';
import { FilterPipe } from './pipes/filter.pipe';
import { SortPipe } from './pipes/sort.pipe';

@Component({
  selector: 'app-custom-pipes',
  standalone: true,
  imports: [FormsModule, CommonModule, ReversePipe, CapitalizePipe, TruncatePipe, FilterPipe, SortPipe],
  templateUrl: './custom-pipes.component.html',
  styleUrl: './custom-pipes.component.css'
})
export class CustomPipesComponent {
  originalText = 'Hello World';
  textToCapitalize = 'hello world';
  longText = 'This is a very long text that will be truncated to demonstrate the truncate pipe functionality';
  userInput = '';
  
  items = [
    { id: 1, name: 'Apple', category: 'Fruit' },
    { id: 2, name: 'Banana', category: 'Fruit' },
    { id: 3, name: 'Carrot', category: 'Vegetable' },
    { id: 4, name: 'Orange', category: 'Fruit' },
    { id: 5, name: 'Broccoli', category: 'Vegetable' }
  ];
  
  numbers = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3];
}
