import { Routes } from '@angular/router';
import { Home } from './pages/home';
import { DocsSite } from './pages/docs-site';
import { Tasks } from './pages/tasks';
import { Komga } from './pages/komga';
import { Freshrss } from './pages/freshrss';
import { UptimeKuma } from './pages/uptime-kuma';
import { Traefik } from './pages/traefik';

export const pages = [
  { path: '', label: 'Home', component: Home },
  { path: 'docs-site', label: 'Docs', component: DocsSite },
  { path: 'tasks', label: 'Tasks', component: Tasks },
  { path: 'komga', label: 'Komga', component: Komga },
  { path: 'freshrss', label: 'FreshRSS', component: Freshrss },
  { path: 'uptime-kuma', label: 'Uptime Kuma', component: UptimeKuma },
  { path: 'traefik', label: 'Traefik', component: Traefik },
];

export const routes: Routes = [
  ...pages.map(({ path, label, component }) => ({ path, component, title: label })),
  { path: '**', redirectTo: '' },
];
