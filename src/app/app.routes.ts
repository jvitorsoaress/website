import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'blog', title: 'nav.blog', loadComponent: () => import('./blog/blog').then(m => m.Blog) },
  { path: 'blog/:slug', loadComponent: () => import('./blog/post').then(m => m.PostPage) },
  { path: '**', redirectTo: '' }
];
