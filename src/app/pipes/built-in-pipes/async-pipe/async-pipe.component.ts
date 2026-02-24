import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Observable, BehaviorSubject, of, throwError } from 'rxjs';
import { map, debounceTime, distinctUntilChanged, switchMap, catchError, startWith } from 'rxjs/operators';
import { ApiService, User, Post } from '../../../services/api.service';

@Component({
  selector: 'app-async-pipe',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './async-pipe.component.html',
  styleUrl: './async-pipe.component.css'
})
export class AsyncPipeComponent implements OnInit {
  // Loading states
  isLoadingUsers$ = new BehaviorSubject<boolean>(false);
  isLoadingPosts$ = new BehaviorSubject<boolean>(false);
  
  // Data observables
  users$!: Observable<User[]>;
  posts$!: Observable<Post[]>;
  searchResults$!: Observable<User[]>;
  realTimeData$!: Observable<any>;
  slowData$!: Observable<any>;
  errorData$ = new BehaviorSubject<string | null>(null);
  
  // Search functionality
  searchQuery = '';
  searchQuery$ = new BehaviorSubject<string>('');

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    // Initialize real-time data
    this.realTimeData$ = this.apiService.getRealTimeData();
    
    // Set up search with debouncing
    this.searchResults$ = this.searchQuery$.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(query => {
        if (query.trim()) {
          return this.apiService.searchUsers(query);
        }
        return of([]);
      }),
      catchError(error => {
        console.error('Search error:', error);
        return of([]);
      })
    );
  }

  // Load users from API
  loadUsers() {
    this.isLoadingUsers$.next(true);
    this.users$ = this.apiService.getUsers().pipe(
      map(users => {
        this.isLoadingUsers$.next(false);
        return users;
      }),
      catchError(error => {
        this.isLoadingUsers$.next(false);
        this.errorData$.next('Failed to load users');
        return of([]);
      })
    );
  }

  // Load posts from API
  loadPosts() {
    this.isLoadingPosts$.next(true);
    this.posts$ = this.apiService.getPosts().pipe(
      map(posts => {
        this.isLoadingPosts$.next(false);
        return posts;
      }),
      catchError(error => {
        this.isLoadingPosts$.next(false);
        this.errorData$.next('Failed to load posts');
        return of([]);
      })
    );
  }

  // Load slow data
  loadSlowData() {
    this.slowData$ = this.apiService.getSlowData().pipe(
      catchError(error => {
        this.errorData$.next('Slow API call failed');
        return of(null);
      })
    );
  }

  // Trigger error
  triggerError() {
    this.apiService.getErrorData().pipe(
      map(() => null),
      catchError(error => {
        this.errorData$.next(error.message);
        return of(null);
      })
    ).subscribe();
  }

  // Clear error
  clearError() {
    this.errorData$.next(null);
  }

  // Handle search query changes
  onSearchChange() {
    this.searchQuery$.next(this.searchQuery);
  }
}
