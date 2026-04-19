import {Component, inject} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {DataService} from '../../services/data.service';

@Component({
  selector: 'app-ideas-list',
  standalone: true,
  imports: [MatIconModule],
  template: `
    <div class="space-y-4 max-w-4xl mx-auto">
      <h2 class="text-2xl font-bold mb-6 text-indigo-700 dark:text-indigo-400">All Submitted Ideas</h2>
      @for (idea of ideas(); track idea.id) {
        <div class="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-6 rounded-2xl shadow-sm hover:border-slate-200 dark:hover:border-slate-600 transition-colors">
           <h3 class="text-lg font-bold text-slate-900 dark:text-white">{{idea.title}}</h3>
           <p class="text-sm text-slate-500 dark:text-slate-400 mb-2">by {{idea.user}}</p>
           <p class="text-sm mb-4 text-slate-600 dark:text-slate-300">{{idea.description}}</p>
           <div class="flex items-center justify-between font-bold text-indigo-700 dark:text-indigo-300">
             <button class="flex items-center gap-2 hover:text-indigo-900 dark:hover:text-indigo-100 transition-colors" 
                [disabled]="dataService.hasLiked(idea.id)"
                (click)="likeIdea(idea.id)"
                [class.opacity-50]="dataService.hasLiked(idea.id)"
                [class.cursor-not-allowed]="dataService.hasLiked(idea.id)">
               <mat-icon class="text-indigo-500 dark:text-indigo-400">thumb_up</mat-icon> {{idea.likes}} Votes
             </button>
           </div>
        </div>
      }
    </div>
  `
})
export class IdeasList {
  dataService = inject(DataService);
  ideas = this.dataService.ideas;

  likeIdea(id: number) {
    this.dataService.likeIdea(id);
  }
}
