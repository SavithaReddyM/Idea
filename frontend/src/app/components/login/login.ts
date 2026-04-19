import {Component, inject} from '@angular/core';
import {ReactiveFormsModule, FormGroup, FormControl, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {AuthService} from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-slate-50 text-slate-900 font-sans">
      <div class="bg-white p-12 rounded-3xl shadow-xl w-full max-w-md border border-slate-100">
        <h1 class="text-3xl font-extrabold mb-8 text-center text-slate-900 tracking-tight">Idea Portal</h1>
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-6">
          <div>
            <label for="email" class="block text-sm font-medium mb-1.5 text-slate-700">Email Address</label>
            <input type="email" id="email" formControlName="email" class="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all" placeholder="you@company.com" />
          </div>
          <div>
            <label for="password" class="block text-sm font-medium mb-1.5 text-slate-700">Password</label>
            <input type="password" id="password" formControlName="password" class="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all" />
          </div>
          <button type="submit" class="w-full bg-indigo-700 hover:bg-indigo-800 text-white p-3 rounded-xl font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">Login</button>
        </form>
        @if (error) { <p class="text-red-500 mt-6 text-sm text-center font-medium">{{error}}</p> }
      </div>
    </div>
  `
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);
  error = '';
  
  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', Validators.required)
  });

  onSubmit() {
    if (this.loginForm.valid) {
      if (this.auth.login(this.loginForm.value.email!, this.loginForm.value.password!)) {
        this.router.navigate(['/dashboard']);
      } else {
        this.error = 'Invalid credentials';
      }
    }
  }
}
