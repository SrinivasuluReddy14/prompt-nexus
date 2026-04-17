import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PromptService } from '../../services/api';

@Component({
  selector: 'app-add-prompt',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './add-prompt.html',
  styleUrl: './add-prompt.css'
})
export class AddPromptComponent {

  title: string = '';
  content: string = '';
  complexity: number = 1;
  loading = false;

  constructor(
    private api: PromptService,
    private router: Router
  ) {}

  addPrompt() {

    if (!this.title.trim()) {
      alert('Enter title');
      return;
    }

    if (!this.content.trim()) {
      alert('Enter content');
      return;
    }

    if (this.complexity < 1 || this.complexity > 10) {
      alert('Complexity must be between 1 and 10');
      return;
    }

    this.loading = true;

    const data = {
      title: this.title,
      content: this.content,
      complexity: this.complexity
    };

    this.api.createPrompt(data).subscribe({
      next: () => {
        alert('Prompt Added Successfully');
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error(err);
        alert('Failed to add prompt');
        this.loading = false;
      }
    });
  }
}