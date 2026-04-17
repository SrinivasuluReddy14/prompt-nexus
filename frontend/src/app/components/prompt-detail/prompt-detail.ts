import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { PromptService } from '../../services/api';

@Component({
  selector: 'app-prompt-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './prompt-detail.html',
  styleUrl: './prompt-detail.css'
})
export class PromptDetailComponent implements OnInit {

  prompt: any = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private api: PromptService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.api.getPrompt(id).subscribe({
        next: (res: any) => {
          this.prompt = res;
          this.loading = false;
          this.cdr.detectChanges();
        },
        error: () => {
          this.loading = false;
          this.cdr.detectChanges();
        }
      });
    }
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