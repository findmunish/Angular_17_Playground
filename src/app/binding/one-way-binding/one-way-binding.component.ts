import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-one-way-binding',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './one-way-binding.component.html',
  styleUrl: './one-way-binding.component.css'
})
export class OneWayBindingComponent {
  // Basic properties for interpolation
  name = 'John Doe';
  firstName = 'John';
  lastName = 'Doe';
  age = 30;
  email = 'john.doe@example.com';
  isActive = true;
  currentYear = new Date().getFullYear();
  
  // Array for *ngFor
  items = [
    { name: 'Item 1', value: 100 },
    { name: 'Item 2', value: 200 },
    { name: 'Item 3', value: 300 }
  ];
  selectedIndex = 0;
  
  // Properties for property binding
  imageUrl = "//data:image/jpeg;base64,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";//'https://via.placeholder.com/150x100/1976d2/ffffff?text=Demo+Image';
  imageAlt = 'APPLE Image';
  imageWidth = 150;
  imageHeight = 100;
  websiteUrl = 'https://angular.io';
  websiteName = 'Angular Official Website';
  linkTarget = '_blank';
  
  // CSS classes and styles
  dynamicClass = 'demo-box success';
  isHighlighted = true;
  textColor = 'blue';
  fontSize = '18px';
  backgroundColor = '#f0f0f0';
  
  // Form controls
  inputValue = 'Initial value';
  placeholderText = 'Enter your text here';
  isDisabled = false;
  textareaValue = 'This is a textarea with initial content.';
  textareaRows = 4;
  textareaCols = 50;
  
  // Attribute binding
  userId = 'user-123';
  userRole = 'admin';
  userStatus = 'active';
  buttonAriaLabel = 'Click to perform action';
  isExpanded = false;
  
  // Class binding
  isSuccess = true;
  isError = false;
  isWarning = false;
  
  // Style binding
  boxWidth = '200px';
  boxHeight = '100px';
  boxBorder = '2px solid #1976d2';
  boxRadius = '8px';
  boxMargin = '10px';
  isBold = true;
  
  // Event binding
  clickCount = 0;
  lastMessage = '';
  isHovered = false;
  
  // Structural directives
  showContent = true;
  
  // Pipes
  currentDate = new Date();
  price = 99.99;
  percentage = 0.75;
  date = new Date();
  
  // Methods for interpolation
  getGreeting(): string {
    return `Hello, ${this.name}!`;
  }
  
  getTotalItems(): number {
    return this.items.length;
  }
  
  getFormattedDate(): string {
    return this.currentDate.toLocaleDateString();
  }
  
  // Methods for class binding
  getAllClasses(): string {
    let classes = 'demo-box';
    if (this.isSuccess) classes += ' success';
    if (this.isError) classes += ' error';
    if (this.isWarning) classes += ' warning';
    return classes;
  }
  
  // Event handlers
  onButtonClick(): void {
    this.clickCount++;
    this.lastMessage = `Button clicked ${this.clickCount} times`;
  }
  
  onButtonClickWithParam(message: string): void {
    // this.clickCount=0;
    this.lastMessage = message;
  }
  
  onInputChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.inputValue = target.value;
  }
  
  onMouseEnter(): void {
    this.isHovered = true;
  }
  
  onMouseLeave(): void {
    this.isHovered = false;
  }
  
  // Structural directive methods
  toggleContent(): void {
    this.showContent = !this.showContent;
  }
  
  addItem(): void {
    const newItem = {
      name: `Item ${this.items.length + 1}`,
      value: (this.items.length + 1) * 100
    };
    this.items.push(newItem);
  }
  
  removeItem(): void {
    if (this.items.length > 0) {
      this.items.pop();
    }
  }
}
