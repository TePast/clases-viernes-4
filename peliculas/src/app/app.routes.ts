import { Routes } from '@angular/router';
import { Paguina1 } from './paguina-1/paguina-1';
import { Paguina2 } from './paguina-2/paguina-2';
import { Paguina3 } from './paguina-3/paguina-3';

export const routes: Routes = [
  { path: '', redirectTo: '/pagina-1', pathMatch: 'full' },
  { path: 'pagina-1', component: Paguina1 },
  { path: 'pagina-2/:id', component: Paguina2 },
  { path: 'pagina-3', component: Paguina3 },
];
