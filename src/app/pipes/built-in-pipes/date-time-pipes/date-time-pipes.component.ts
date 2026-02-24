import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-date-time-pipes',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './date-time-pipes.component.html',
  styleUrl: './date-time-pipes.component.css'
})
export class DateTimePipesComponent {
  currentDate = new Date();
  birthday = new Date(1990, 5, 15);
  meetingDate = new Date(2024, 11, 25, 14, 30);
  deadline = new Date(2024, 11, 31, 23, 59);
  userDate = new Date().toISOString().slice(0, 16);
  selectedFormat = 'medium';
}
