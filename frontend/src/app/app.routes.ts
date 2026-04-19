import {Routes} from '@angular/router';

export const routes: Routes = [
  {path: '', redirectTo: 'login', pathMatch: 'full'},
  {path: 'login', loadComponent: () => import('./components/login/login').then(m => m.Login)},
  {
    path: 'dashboard', 
    loadComponent: () => import('./components/dashboard/dashboard').then(m => m.Dashboard),
    children: [
        {path: '', loadComponent: () => import('./components/dashboard-home/dashboard-home').then(m => m.DashboardHome)},
        {path: 'submit', loadComponent: () => import('./components/submit-idea/submit-idea').then(m => m.SubmitIdea)},
        {path: 'ideas', loadComponent: () => import('./components/ideas-list/ideas-list').then(m => m.IdeasList)},
        {path: 'my-ideas', loadComponent: () => import('./components/my-ideas/my-ideas').then(m => m.MyIdeasList)}
    ]
  }
];
