import { Injectable, computed, signal } from '@angular/core';
import { Task, Status } from '../models/task';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly _tasks = signal<Task[]>([
  { id: 1, title: 'Boodschappen doen', date: new Date(2026, 10, 22), status: 'todo' },
  { id: 2, title: 'Rapport afwerken', date: new Date(2026, 10, 25), status: 'done' },
  { id: 3, title: 'Tandarts bellen', date: new Date(2026, 10, 28), status: 'postponed' },
]);
private nextId = 4;

  readonly tasks = this._tasks.asReadonly();

  readonly total = computed(() => this._tasks().length);
  readonly completed = computed(() => this._tasks().filter(t => t.status === 'done').length);
  readonly postponed = computed(() => this._tasks().filter(t => t.status === 'postponed').length);
  readonly remaining = computed(() => this._tasks().filter(t => t.status === 'todo').length);

  add(title: string, date:Date): void {
    const trimmed = title.trim();
    if (!trimmed) return;
    this._tasks.update(tasks => [
      ...tasks,
      { id: this.nextId++, title: trimmed,date, status: 'todo' },
    ]);
  }

  setStatus(id: number, status: Status): void {
    this._tasks.update(tasks =>
      tasks.map(t => (t.id === id ? { ...t, status } : t)),
    );
  }

  remove(id: number): void {
    this._tasks.update(tasks => tasks.filter(t => t.id !== id));
  }
}