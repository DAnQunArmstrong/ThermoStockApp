import { Routes } from '@angular/router';
import { PartList } from './components/part-list/part-list';
import { PartForm } from './components/part-form/part-form';
import { PartDetail } from './components/part-detail/part-detail';

export const routes: Routes = [
  { path: '', redirectTo: 'parts', pathMatch: 'full' },
  { path: 'parts', component: PartList },
  { path: 'parts/new', component: PartForm },
  { path: 'parts/:id', component: PartDetail },
  { path: 'parts/:id/edit', component: PartForm },
  { path: '**', redirectTo: 'parts' }
];
