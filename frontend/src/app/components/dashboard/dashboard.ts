import {Component, inject, signal} from '@angular/core';
import {Router, RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {CommonModule} from '@angular/common';
import {AuthService} from '../../services/auth.service';
import {DataService} from '../../services/data.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, MatIconModule, CommonModule],
  template: `
    <div [ngClass]="{'dark': dataService.isDarkMode()}" class="min-h-screen">
      <div class="h-full bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      <nav class="flex items-center justify-between px-8 py-4 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div class="flex items-center gap-2">
            <span class="text-xl font-bold text-indigo-700 dark:text-indigo-400 tracking-tight">Sivion Global Technologies</span>
        </div>
        <div class="flex gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a routerLink="/dashboard" routerLinkActive="text-indigo-700 dark:text-indigo-400" [routerLinkActiveOptions]="{exact: true}"  class="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">Dashboard</a>
          <a routerLink="/dashboard/ideas" routerLinkActive="text-indigo-700 dark:text-indigo-400" class="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">All Ideas</a>
          <a routerLink="/dashboard/my-ideas" routerLinkActive="text-indigo-700 dark:text-indigo-400" class="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">My Ideas</a>
          <a routerLink="/dashboard/submit" routerLinkActive="text-indigo-700 dark:text-indigo-400" class="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">Submit Idea</a>
        </div>
        <div class="flex items-center gap-4">
          <button (click)="dataService.toggleTheme()" class="p-2 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-all">
             <mat-icon>{{dataService.isDarkMode() ? 'wb_sunny' : 'brightness_2'}}</mat-icon>
          </button>
          <div class="flex items-center gap-3 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-600 cursor-pointer relative transition-all" 
               (click)="toggleProfile()" 
               tabindex="0"
               role="button">
            <span class="text-sm font-medium">Savitha K</span>
            <mat-icon class="text-indigo-600 dark:text-indigo-400">account_circle</mat-icon>
            @if (showProfile()) {
              <div class="absolute top-full right-0 mt-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-xl w-56 z-50 shadow-lg">
                  <p class="font-semibold text-slate-900 dark:text-white">Savitha K</p>
                  <p class="text-xs text-slate-500 dark:text-slate-400 mb-4">savitha.kunta12@gmail.com</p>
                  <div class="border-t border-slate-100 dark:border-slate-700 my-2"></div>
                  <button (click)="logout()" class="w-full text-left text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-medium text-sm">Logout</button>
              </div>
            }
          </div>
        </div>
      </nav>
      <main class="p-8 max-w-7xl mx-auto">
        <router-outlet></router-outlet>
      </main>
      </div>
    </div>
  `
})
export class Dashboard {
  showProfile = signal(false);
  dataService = inject(DataService);
  private auth = inject(AuthService);
  private router = inject(Router);

  toggleProfile() {
    this.showProfile.update(v => !v);
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
