import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-two-way-binding',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './two-way-binding.component.html',
  styleUrl: './two-way-binding.component.css'
})
export class TwoWayBindingComponent {
  // Basic two-way binding properties
  basicText = 'Hello Angular!';
  basicTextarea = 'This is a textarea with two-way binding.';
  basicNumber = 42;
  
  // Form controls
  isChecked = false;
  selectedOption = 'option1';
  selectedCountry = '';
  
  // Complex objects
  userProfile = {
    name: 'John Doe',
    email: 'john@example.com',
    age: 30,
    isActive: true
  };
  
  // Arrays and lists
  items: string[] = ['Item 1', 'Item 2', 'Item 3'];
  newItem = '';
  
  todos: { text: string; completed: boolean }[] = [
    { text: 'Learn Angular', completed: false },
    { text: 'Build an app', completed: true },
    { text: 'Deploy to production', completed: false }
  ];
  newTodo = '';
  
  // Custom two-way binding
  counterValue = 0;
  customText = 'Custom text input';
  
  // Form validation
  formData = {
    email: '',
    password: '',
    confirmPassword: ''
  };
  
  // Real-time updates
  searchTerm = '';
  searchItems = ['Angular', 'React', 'Vue', 'TypeScript', 'JavaScript', 'HTML', 'CSS'];
  textWithCounter = '';
  
  // Array methods
  addItem(): void {
    if (this.newItem.trim()) {
      this.items.push(this.newItem.trim());
      this.newItem = '';
    }
  }
  
  removeItem(index: number): void {
    this.items.splice(index, 1);
  }
  
  addTodo(): void {
    if (this.newTodo.trim()) {
      this.todos.push({ text: this.newTodo.trim(), completed: false });
      this.newTodo = '';
    }
  }
  
  removeTodo(index: number): void {
    this.todos.splice(index, 1);
  }
  
  getCompletedCount(): number {
    return this.todos.filter(todo => todo.completed).length;
  }
  
  getFilteredItems(): string[] {
    if (!this.searchTerm.trim()) {
      return this.searchItems;
    }
    return this.searchItems.filter(item => 
      item.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
  
  // Custom counter methods
  incrementCounter(): void {
    if (this.counterValue < 100) {
      this.counterValue++;
    }
  }
  
  decrementCounter(): void {
    if (this.counterValue > 0) {
      this.counterValue--;
    }
  }
}
