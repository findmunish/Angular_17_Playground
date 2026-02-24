import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-json-pipe',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './json-pipe.component.html',
  styleUrl: './json-pipe.component.css'
})
export class JsonPipeComponent {
  simpleObject = {
    name: 'John Doe',
    age: 30,
    email: 'john@example.com',
    isActive: true
  };

  complexObject = {
    user: {
      id: 1,
      profile: {
        firstName: 'John',
        lastName: 'Doe',
        avatar: 'https://example.com/avatar.jpg',
        preferences: {
          theme: 'dark',
          notifications: true,
          language: 'en'
        }
      },
      roles: ['admin', 'user'],
      permissions: {
        read: true,
        write: false,
        delete: false
      }
    },
    metadata: {
      createdAt: new Date(),
      lastLogin: new Date(),
      version: '1.0.0'
    }
  };

  arrayOfObjects = [
    { id: 1, name: 'Product A', price: 29.99, category: 'Electronics' },
    { id: 2, name: 'Product B', price: 49.99, category: 'Clothing' },
    { id: 3, name: 'Product C', price: 19.99, category: 'Books' }
  ];

  formData = {
    personalInfo: {
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@example.com'
    },
    address: {
      street: '123 Main St',
      city: 'New York',
      zipCode: '10001'
    },
    preferences: {
      newsletter: true,
      notifications: false
    }
  };

  apiResponse = {
    status: 'success',
    data: {
      users: [
        { id: 1, name: 'Alice', status: 'active' },
        { id: 2, name: 'Bob', status: 'inactive' }
      ],
      pagination: {
        page: 1,
        limit: 10,
        total: 2
      }
    },
    message: 'Users retrieved successfully',
    timestamp: new Date().toISOString()
  };

  userJsonInput = '';
  parsedUserJson: any = null;
  jsonError = '';

  parseUserJson() {
    try {
      if (this.userJsonInput.trim()) {
        this.parsedUserJson = JSON.parse(this.userJsonInput);
        this.jsonError = '';
      } else {
        this.parsedUserJson = this.simpleObject;
        this.jsonError = '';
      }
    } catch (error) {
      this.jsonError = 'Invalid JSON format. Please check your input.';
      this.parsedUserJson = null;
    }
  }
}
