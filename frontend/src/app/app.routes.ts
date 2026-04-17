import { Routes } from '@angular/router';
import { PromptListComponent } from './components/prompt-list/prompt-list';
import { AddPromptComponent } from './components/add-prompt/add-prompt';
import { PromptDetailComponent } from './components/prompt-detail/prompt-detail';

export const routes: Routes = [
  { path: '', component: PromptListComponent },
  { path: 'add', component: AddPromptComponent },
  { path: 'prompt/:id', component: PromptDetailComponent },
  { path: '**', redirectTo: '' }
];