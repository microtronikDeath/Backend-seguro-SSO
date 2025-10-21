import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, tap, throwError, Observable } from 'rxjs';
import { AuthToken, User, LoginPayload, NotificationData, OtpLogin } from '../../shared/models/api.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private readonly apiUrl = 'http://127.0.0.1:3000/api';
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  authToken = signal<string | null>(this.isBrowser ? localStorage.getItem('authToken') : null);
  currentUser = signal<User | null>(null);
  isLoggedIn = computed(() => !!this.authToken());

  sessionExpired = signal<boolean>(false);

  login(credentials: LoginPayload) {
    let endpoint = '';
    let usernameForDisplay = '';

    if ('email' in credentials) {
      endpoint = `${this.apiUrl}/v2/auth/login`;
      usernameForDisplay = credentials.email.split('@')[0];
    } else if ('document' in credentials) {
      endpoint = `${this.apiUrl}/v1/auth/login`;
      usernameForDisplay = `Usuario ${credentials.document}`;
    } else {
      return throwError(() => new Error('Credenciales inválidas'));
    }

    return this.http.post<AuthToken>(endpoint, credentials).pipe(
      tap(res => this.handleSuccessfulLogin(res, usernameForDisplay)),
      catchError(err => this.handleLoginError(err))
    );
  }
  
  requestOtp(notificationData: NotificationData): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/v1/notifications/send`, notificationData);
  }

  loginWithOtp(otpData: OtpLogin) {
    return this.http.post<AuthToken>(`${this.apiUrl}/v3/auth/login`, otpData).pipe(
      tap(res => this.handleSuccessfulLogin(res, `Usuario OTP`)),
      catchError(err => this.handleLoginError(err))
    );
  }

  register(user: Omit<User, 'id'>) {
     return this.http.post<User>(`${this.apiUrl}/user`, user).pipe(
        tap(() => this.router.navigate(['/auth/login']))
     );
  }

  handleSessionExpired() {
    this.sessionExpired.set(true);
  }

  logout() {
    this.authToken.set(null);
    this.currentUser.set(null);
    if (this.isBrowser) {
      localStorage.removeItem('authToken');
    }
    this.sessionExpired.set(false);
    this.router.navigate(['/auth/login']);
  }

  private handleSuccessfulLogin(tokens: AuthToken, username: string) {
    this.authToken.set(tokens.tokenJWT);
    if (this.isBrowser) {
      localStorage.setItem('authToken', tokens.tokenJWT);
    }
    this.currentUser.set({ username, document: 'N/A' });
    this.router.navigate(['/dashboard']);
  }

  private handleLoginError(error: any) {
    if (this.isBrowser) {
      localStorage.removeItem('authToken');
    }
    return throwError(() => new Error('Login fallido'));
  }
}
