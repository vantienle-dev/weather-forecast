import { Routes } from '@angular/router';
import { App } from './app';
import { AppTestingComponent } from './app.testing';

export const routes: Routes = [
  {
    path: '',
    component: App,
  },
  {
    path: 'testing',
    component: AppTestingComponent,
  },
  {
    path: 'users',
    loadComponent: () =>
      import('./features/user/components/user-list/user-list.component').then(
        (module) => module.UserListComponent,
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
