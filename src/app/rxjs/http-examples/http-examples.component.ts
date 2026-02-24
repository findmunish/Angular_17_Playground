import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, retry, timeout, map, switchMap, mergeMap } from 'rxjs/operators';

@Component({
  selector: 'app-http-examples',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './http-examples.component.html',
  styleUrl: './http-examples.component.css'
})
export class HttpExamplesComponent implements OnInit, OnDestroy {
  // HTTP data
  users: any[] = [];
  posts: any[] = [];
  comments: any[] = [];
  
  // Loading states
  loadingUsers = false;
  loadingPosts = false;
  loadingComments = false;
  
  // Error states
  errorMessage = '';
  
  // Search functionality
  searchTerm = '';
  searchResults: any[] = [];
  
  private subscriptions: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    // Component initialization
  }

  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  // Basic HTTP requests
  loadUsers() {
    this.loadingUsers = true;
    this.errorMessage = '';
    
    const sub = this.http.get<any[]>('http://localhost:3000/users').pipe(
      catchError(error => {
        this.errorMessage = 'Failed to load users';
        this.loadingUsers = false;
        return of([]);
      })
    ).subscribe(users => {
      this.users = users;
      this.loadingUsers = false;
    });
    
    this.subscriptions.push(sub);
  }

  loadPosts() {
    this.loadingPosts = true;
    this.errorMessage = '';
    
    const sub = this.http.get<any[]>('http://localhost:3000/posts').pipe(
      catchError(error => {
        this.errorMessage = 'Failed to load posts';
        this.loadingPosts = false;
        return of([]);
      })
    ).subscribe(posts => {
      this.posts = posts;
      this.loadingPosts = false;
    });
    
    this.subscriptions.push(sub);
  }

  loadComments() {
    this.loadingComments = true;
    this.errorMessage = '';
    
    const sub = this.http.get<any[]>('http://localhost:3000/comments').pipe(
      catchError(error => {
        this.errorMessage = 'Failed to load comments';
        this.loadingComments = false;
        return of([]);
      })
    ).subscribe(comments => {
      this.comments = comments;
      this.loadingComments = false;
    });
    
    this.subscriptions.push(sub);
  }

  // HTTP with error handling
  loadWithErrorHandling() {
    this.errorMessage = '';
    
    const sub = this.http.get<any[]>('http://localhost:3000/nonexistent').pipe(
      catchError(error => {
        this.errorMessage = `Error: ${error.message}`;
        return of([]);
      })
    ).subscribe(data => {
      console.log('Data with error handling:', data);
    });
    
    this.subscriptions.push(sub);
  }

  // HTTP with retry
  loadWithRetry() {
    this.errorMessage = '';
    
    const sub = this.http.get<any[]>('http://localhost:3000/users').pipe(
      retry(3),
      catchError(error => {
        this.errorMessage = `Failed after retries: ${error.message}`;
        return of([]);
      })
    ).subscribe(users => {
      console.log('Users with retry:', users);
    });
    
    this.subscriptions.push(sub);
  }

  // HTTP with timeout
  loadWithTimeout() {
    this.errorMessage = '';
    
    const sub = this.http.get<any[]>('http://localhost:3000/slowdata').pipe(
      timeout(5000),
      catchError(error => {
        this.errorMessage = `Timeout: ${error.message}`;
        return of([]);
      })
    ).subscribe(data => {
      console.log('Data with timeout:', data);
    });
    
    this.subscriptions.push(sub);
  }

  // HTTP with operators
  loadWithOperators() {
    this.errorMessage = '';
    
    const sub = this.http.get<any[]>('http://localhost:3000/users').pipe(
      map(users => users.filter(user => user.id <= 5)),
      catchError(error => {
        this.errorMessage = `Error with operators: ${error.message}`;
        return of([]);
      })
    ).subscribe(filteredUsers => {
      console.log('Filtered users:', filteredUsers);
    });
    
    this.subscriptions.push(sub);
  }

  // Search functionality
  searchUsers() {
    if (!this.searchTerm.trim()) {
      this.searchResults = [];
      return;
    }
    
    const sub = this.http.get<any[]>(`http://localhost:3000/users?q=${this.searchTerm}`).pipe(
      catchError(error => {
        this.errorMessage = 'Search failed';
        return of([]);
      })
    ).subscribe(results => {
      this.searchResults = results;
    });
    
    this.subscriptions.push(sub);
  }

  // Clear methods
  clearUsers() {
    this.users = [];
  }

  clearPosts() {
    this.posts = [];
  }

  clearComments() {
    this.comments = [];
  }

  clearSearch() {
    this.searchResults = [];
    this.searchTerm = '';
  }

  clearAll() {
    this.clearUsers();
    this.clearPosts();
    this.clearComments();
    this.clearSearch();
    this.errorMessage = '';
  }

  // Demo methods
  demonstrateHttpOperators() {
    // SwitchMap example
    const switchMapSub = this.http.get<any[]>('http://localhost:3000/users').pipe(
      switchMap(users => this.http.get<any[]>(`http://localhost:3000/posts?userId=${users[0].id}`))
    ).subscribe(posts => {
      console.log('Posts for first user:', posts);
    });
    
    this.subscriptions.push(switchMapSub);
  }

  demonstrateHttpErrorHandling() {
    const sub = this.http.get<any[]>('http://localhost:3000/error').pipe(
      catchError(error => {
        console.error('HTTP Error:', error);
        return throwError(() => new Error('Custom error message'));
      })
    ).subscribe({
      next: data => console.log('Success:', data),
      error: error => console.error('Handled error:', error.message)
    });
    
    this.subscriptions.push(sub);
  }
}
