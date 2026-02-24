import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, throwError, timer } from 'rxjs';
import { map, delay, catchError } from 'rxjs/operators';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  active: boolean;
  createdAt: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  authorId: number;
  published: boolean;
  createdAt: string;
  tags: string[];
}

export interface Comment {
  id: number;
  postId: number;
  authorId: number;
  content: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  timestamp: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  // Get all users
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseUrl}/users`).pipe(
      delay(1000), // Simulate network delay
      catchError(this.handleError)
    );
  }

  // Get user by ID
  getUser(id: number): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/users/${id}`).pipe(
      delay(500),
      catchError(this.handleError)
    );
  }

  // Get all posts
  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.baseUrl}/posts`).pipe(
      delay(800),
      catchError(this.handleError)
    );
  }

  // Get posts by author
  getPostsByAuthor(authorId: number): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.baseUrl}/posts?authorId=${authorId}`).pipe(
      delay(600),
      catchError(this.handleError)
    );
  }

  // Get comments for a post
  getComments(postId: number): Observable<Comment[]> {
    return this.http.get<Comment[]>(`${this.baseUrl}/comments?postId=${postId}`).pipe(
      delay(400),
      catchError(this.handleError)
    );
  }

  // Search users
  searchUsers(query: string): Observable<User[]> {
    const params = new HttpParams().set('q', query);
    return this.http.get<User[]>(`${this.baseUrl}/users`, { params }).pipe(
      delay(300),
      catchError(this.handleError)
    );
  }

  // Simulate a slow API call
  getSlowData(): Observable<any> {
    return timer(3000).pipe(
      map(() => ({
        message: 'This is a slow API call',
        timestamp: new Date().toISOString(),
        data: { slow: true, delay: '3 seconds' }
      }))
    );
  }

  // Simulate an API error
  getErrorData(): Observable<any> {
    return throwError(() => new Error('Simulated API error'));
  }

  // Get real-time data (simulated)
  getRealTimeData(): Observable<any> {
    return timer(0, 2000).pipe(
      map(() => ({
        timestamp: new Date().toISOString(),
        randomValue: Math.floor(Math.random() * 100),
        status: 'online'
      }))
    );
  }

  private handleError(error: any): Observable<never> {
    console.error('API Error:', error);
    return throwError(() => new Error('Something went wrong. Please try again.'));
  }
}
