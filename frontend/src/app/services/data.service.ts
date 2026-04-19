import {Injectable, signal} from '@angular/core';

export interface Idea {
  id: number;
  title: string;
  user: string;
  description: string;
  likes: number;
}

@Injectable({providedIn: 'root'})
export class DataService {
  private _ideas = signal<Idea[]>([
    {id: 1, title: 'AI Chatbot for Support', user: 'Shaluja', description: 'Enhance CS experience', likes: 120},
    {id: 2, title: 'Automation Tool Improvements', user: 'Ravi', description: 'Faster internal processes', likes: 95},
    {id: 3, title: 'New Bug Tracking System', user: 'Sneha', description: 'Better issue management', likes: 100}
  ]);

  private likedIdeas = signal<number[]>([]);
  isDarkMode = signal<boolean>(false);

  ideas = this._ideas.asReadonly();
  
  toggleTheme() {
    this.isDarkMode.update(v => {
      console.log('Theme toggled:', !v);
      return !v;
    });
  }

  hasLiked(id: number) {
    return this.likedIdeas().includes(id);
  }

  addIdea(idea: Omit<Idea, 'id' | 'likes'>) {
    this._ideas.update(current => [...current, {
      ...idea,
      id: current.length + 1,
      likes: 0
    }]);
  }

  likeIdea(id: number) {
    if (this.hasLiked(id)) return;
    
    this._ideas.update(current => current.map(idea => 
      idea.id === id ? {...idea, likes: idea.likes + 1} : idea
    ));
    this.likedIdeas.update(current => [...current, id]);
  }

  updateIdea(id: number, updatedIdea: {title: string, description: string}) {
    this._ideas.update(current => current.map(idea => 
      idea.id === id ? {...idea, ...updatedIdea} : idea
    ));
  }
}
