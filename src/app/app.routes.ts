import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Projects } from './projects/projects';
import { Contact } from './contact/contact';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'projects', component: Projects, title: 'nav.projects' },
  { path: 'blog', title: 'nav.blog', loadComponent: () => import('./blog/blog').then(m => m.Blog) },
  { path: 'blog/:slug', loadComponent: () => import('./blog/post').then(m => m.PostPage) },
  { path: 'contact', component: Contact, title: 'nav.contact' },
  { path: '**', redirectTo: '' }
];
