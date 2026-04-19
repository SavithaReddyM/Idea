import {Injectable, signal} from '@angular/core';

@Injectable({providedIn: 'root'})
export class AuthService {
  private _isAuthenticated = signal(false);
  
  isAuthenticated = this._isAuthenticated.asReadonly();

  login(email: string, password: string): boolean {
    if ((email === 'savitha.kunta12@gmail.com' && password === 'Savitha123') ||
        (email === 'sarayu@gmail.com' && password === 'Sarayu123')) {
      this._isAuthenticated.set(true);
      return true;
    }
    return false;
  }

  logout() {
    this._isAuthenticated.set(false);
  }
}
