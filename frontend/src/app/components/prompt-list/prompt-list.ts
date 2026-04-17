import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PromptService } from '../../services/api';

@Component({
  selector: 'app-prompt-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './prompt-list.html',
  styleUrl: './prompt-list.css'
})
export class PromptListComponent implements OnInit {

  prompts: any[] = [];

  constructor(private api: PromptService) {}

  ngOnInit(): void {
    this.api.getPrompts().subscribe({
      next: (res: any[]) => {

        this.prompts = res.map(item => ({
          ...item,
          complexity: Number(item.complexity) || 1
        }));

      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  getComplexityClass(value: number): string {

    const num = Number(value);

    if (num >= 1 && num <= 3) return 'low';
    if (num >= 4 && num <= 7) return 'medium';
    return 'high';
  }

  getComplexityLabel(value: number): string {

    const num = Number(value);

    if (num >= 1 && num <= 3) return 'Low';
    if (num >= 4 && num <= 7) return 'Medium';
    return 'High';
  }
}