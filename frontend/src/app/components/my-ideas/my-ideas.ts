import {Component, inject, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {DataService} from '../../services/data.service';
import {ReactiveFormsModule, FormGroup, FormControl, Validators} from '@angular/forms';

@Component({
  selector: 'app-my-ideas',
  standalone: true,
  imports: [MatIconModule, ReactiveFormsModule],
  template: `
    <div class="space-y-4 max-w-4xl mx-auto">
      <h2 class="text-2xl font-bold mb-6 text-indigo-400">My Ideas</h2>
      @for (idea of myIdeas(); track idea.id) {
        <div class="bg-slate-900 border border-slate-800 p-6 rounded-xl">
           @if (editingId() !== idea.id) {
             <h3 class="text-lg font-bold text-white">{{idea.title}}</h3>
             <p class="text-sm text-slate-400 mb-2">by {{idea.user}}</p>
             <p class="text-sm mb-4 text-slate-300">{{idea.description}}</p>
             <button (click)="startEdit(idea)" class="text-indigo-400 hover:text-indigo-200">Edit</button>
           } @else {
             <form [formGroup]="editForm" (ngSubmit)="saveEdit(idea.id)" class="space-y-2">
                <input type="text" formControlName="title" class="w-full bg-slate-800 border p-2 rounded text-white" />
                <textarea formControlName="description" class="w-full bg-slate-800 border p-2 rounded text-white"></textarea>
                <button type="submit" class="bg-indigo-600 text-white px-4 py-2 rounded">Save</button>
                <button type="button" (click)="cancelEdit()" class="ml-2 text-slate-400">Cancel</button>
             </form>
           }
        </div>
      }
    </div>
  `
})
export class MyIdeasList {
  private dataService = inject(DataService);
  myIdeas = signal(this.dataService.ideas().filter(i => i.user === 'Savitha K'));
  editingId = signal<number | null>(null);
  
  editForm = new FormGroup({
     title: new FormControl('', Validators.required),
     description: new FormControl('', Validators.required)
  });

  startEdit(idea: {id: number, title: string, description: string, user: string, likes: number}) {
    this.editingId.set(idea.id);
    this.editForm.setValue({title: idea.title, description: idea.description});
  }

  cancelEdit() {
    this.editingId.set(null);
  }

  saveEdit(id: number) {
    if (this.editForm.valid) {
      this.dataService.updateIdea(id, {
        title: this.editForm.value.title!,
        description: this.editForm.value.description!
      });
      this.myIdeas.set(this.dataService.ideas().filter(i => i.user === 'Savitha K'));
      this.editingId.set(null);
    }
  }
}
