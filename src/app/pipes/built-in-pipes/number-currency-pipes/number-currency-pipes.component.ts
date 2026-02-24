import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-number-currency-pipes',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './number-currency-pipes.component.html',
  styleUrl: './number-currency-pipes.component.css'
})
export class NumberCurrencyPipesComponent {
  originalNumber = 1234.5678;
  price = 99.99;
  percentage = 0.7543;
  decimalNumber = 3.14159265359;
  userNumber = 0;
  selectedCurrency = 'USD';
}
