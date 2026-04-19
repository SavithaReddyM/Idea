import {Component} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [MatIconModule],
  template: `
    <div class="space-y-10">
      <section>
        <h2 class="text-2xl font-bold mb-6 text-slate-800">Top Ideas This Week</h2>
        <div class="grid grid-cols-3 gap-6">
          @for (idea of topIdeas; track idea.id) {
            <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
               <h3 class="font-bold text-slate-900 dark:text-white text-lg mb-2">{{idea.title}}</h3>
               <p class="text-sm text-slate-500 dark:text-slate-400">{{idea.description}}</p>
            </div>
          }
        </div>
      </section>

      <section>
        <h2 class="text-2xl font-bold mb-6 text-slate-800 dark:text-white">Weekly Winners</h2>
        <div class="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
          @for (winner of winners; track winner.rank) {
            <div class="p-6 flex items-center justify-between border-b border-slate-50 dark:border-slate-700 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              <div class="flex items-center gap-6">
                <span class="text-3xl font-bold text-indigo-200 dark:text-indigo-900">#{{winner.rank}}</span>
                <div>
                   <h3 class="font-bold text-slate-900 dark:text-white">{{winner.title}}</h3>
                   <span class="text-sm text-slate-500 dark:text-slate-400">Submitted by {{winner.user}}</span>
                </div>
              </div>
              <div class="flex items-center gap-2 font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950 px-3 py-1 rounded-full">
                <mat-icon class="text-indigo-500 dark:text-indigo-400">thumb_up</mat-icon> {{winner.points}}
              </div>
            </div>
          }
        </div>
      </section>

      <section>
        <h2 class="text-2xl font-bold mb-6 text-slate-800 dark:text-white">Key Metrics</h2>
        <div class="grid grid-cols-3 gap-6">
          @for (stat of [{label: 'Total Ideas', val: stats.totalIdeas}, {label: 'Total Likes', val: stats.totalVotes}, {label: 'Ideas This Week', val: stats.ideasThisWeek}]; track stat.label) {
            <div class="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
               <div class="text-4xl font-bold text-indigo-700 dark:text-indigo-400 mb-1">{{stat.val}}</div>
               <div class="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">{{stat.label}}</div>
            </div>
          }
        </div>
      </section>
    </div>
  `
})
export class DashboardHome {
  topIdeas = [
    {id: 1, title: 'AI Chatbot for Support', description: 'Enhance CS experience', likes: 120},
    {id: 2, title: 'Automation Tool Improvements', description: 'Faster internal processes', likes: 95},
    {id: 3, title: 'New Bug Tracking System', description: 'Better issue management', likes: 80}
  ];
  winners = [
    {rank: 1, title: 'AI Chatbot for Support', user: 'Shaluja', points: 150},
    {rank: 2, title: 'Automation Tool Improvements', user: 'Ravi', points: 115},
    {rank: 3, title: 'New Bug Tracking System', user: 'Sneha', points: 100}
  ];
  stats = {totalIdeas: 45, totalVotes: 695, ideasThisWeek: 12};
}
