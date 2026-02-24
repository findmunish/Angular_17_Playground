import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pipe-parameters',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './pipe-parameters.component.html',
  styleUrl: './pipe-parameters.component.css'
})
export class PipeParametersComponent {
  currentDate = new Date();
  price = 1234.5678;
  number = 1234.5678;
  percentage = 0.7543;
  longText = 'This is a longer text to demonstrate the slice pipe with different parameters';
  
  // Interactive demo properties
  userNumber = 0;
  selectedCurrency = 'USD';
  numberFormat = '2.2-2';
  dateFormat = 'medium';
}
