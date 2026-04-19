import {Component, inject} from '@angular/core';
import {ReactiveFormsModule, FormGroup, FormControl, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {DataService} from '../../services/data.service';

@Component({
  selector: 'app-submit-idea',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="max-w-2xl mx-auto bg-slate-900 p-8 rounded-xl border border-slate-800 shadow-lg">
      <h2 class="text-2xl font-bold mb-6 text-indigo-400">Submit New Idea</h2>
      <form [formGroup]="ideaForm" (ngSubmit)="onSubmit()" class="space-y-4">
        <div>
           <label for="title" class="block text-sm mb-1 text-slate-300">Idea Title <span class="text-red-500">*</span></label>
           <input type="text" id="title" formControlName="title" placeholder="Enter a catchy title for your idea" class="w-full bg-slate-800 border border-slate-700 p-2 rounded focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white" />
        </div>
        <div>
           <label for="description" class="block text-sm mb-1 text-slate-300">Description <span class="text-red-500">*</span></label>
           <textarea id="description" formControlName="description" placeholder="Briefly describe your idea and the problem it solves" class="w-full bg-slate-800 border border-slate-700 p-2 rounded focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white h-32"></textarea>
        </div>
        <div>
           <label for="file" class="block text-sm mb-1 text-slate-300">Attach File</label>
           <input type="file" id="file" (change)="onFileChange($event)" class="w-full bg-slate-800 border border-slate-700 p-2 rounded text-slate-300" />
        </div>
        <button type="submit" 
                [disabled]="!isSubmissionEnabled"
                [class.opacity-50]="!isSubmissionEnabled"
                [class.cursor-not-allowed]="!isSubmissionEnabled"
                class="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-bold transition-all transform hover:scale-[1.02]">
                Submit Idea
        </button>
        @if (!isSubmissionEnabled) {
          <p class="text-red-400 text-sm mt-2 text-center">Submissions are only allowed Monday 9:00 AM to Friday 6:00 PM.</p>
        }
      </form>
    </div>
  `
})
export class SubmitIdea {
  private dataService = inject(DataService);
  private router = inject(Router);

  ideaForm = new FormGroup({
     title: new FormControl('', Validators.required),
     description: new FormControl('', Validators.required),
     file: new FormControl(null)
  });

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
        console.log('File selected:', input.files[0]);
    }
  }

  
  get isSubmissionEnabled(): boolean {
    const now = new Date();
    const day = now.getDay(); // 0 is Sunday, 1 is Monday
    const hour = now.getHours();

    // Monday (1) to Friday (5)
    if (day >= 1 && day <= 5) {
      if (day === 1 && hour < 9) return false; // Monday before 9 AM
      if (day === 5 && hour >= 18) return false; // Friday after 6 PM
      return true;
    }
    return false;
  }

  onSubmit() {
    if (this.ideaForm.valid && this.isSubmissionEnabled) {
      this.dataService.addIdea({
        title: this.ideaForm.value.title!,
        description: this.ideaForm.value.description!,
        user: 'Savitha K' // Using current user stub for now
      });
      this.router.navigate(['/dashboard/ideas']);
    }
  }
}
