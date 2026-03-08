import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SessionService {

  // Key used to store the current user in localStorage
  private key = 'currentUser';

  // Save username to persist the session
  login(username: string) {
    localStorage.setItem(this.key, username);
  }

  // Clear stored user session
  logout() {
    localStorage.removeItem(this.key);
  }

  // Retrieve current user from storage
  getUser(): string | null {
    return localStorage.getItem(this.key);
  }

  // Check if a user session exists
  isLoggedIn(): boolean {
    return !!this.getUser();
  }
}