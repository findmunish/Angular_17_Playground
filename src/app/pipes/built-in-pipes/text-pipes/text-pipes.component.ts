import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-text-pipes',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './text-pipes.component.html',
  styleUrl: './text-pipes.component.css'
})
export class TextPipesComponent {
  originalText = 'Hello Angular Pipes!';
  longText = 'This is a longer text to demonstrate the slice pipe functionality';
  userInput = 'shashi';
  oneway = "string in quotes"
}
