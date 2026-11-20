import { Routes } from '@angular/router';
import { beheerGuard } from './beheer-guard';
import { Overview } from './pages/overview/overview';
import { TaskDetail } from './pages/task-detail/task-detail';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
    {path: '', redirectTo: 'tasks', pathMatch: 'full'},
    {path: 'tasks', component: Overview, title: 'My to do list.'},
    {
        path: 'task/new',
        loadComponent: ()=> import('./pages/task-new/task-new').then(m=>m.TaskNew),
        canActivate: [beheerGuard],
        title: 'New Task'
    },
    { path: 'task/:id', component: TaskDetail, title: 'Task' },
    {path: '**', component: NotFound, title: 'Cant find task'}
];
