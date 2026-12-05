import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { formatDate } from '@angular/common';
import { Task, Status } from '../models/task';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly _tasks = signal<Task[]>([]);

  readonly tasks = this._tasks.asReadonly();

  readonly total = computed(() => this._tasks().length);
  readonly completed = computed(() => this._tasks().filter(t => t.status === 'done').length);
  readonly postponed = computed(() => this._tasks().filter(t => t.status === 'postponed').length);
  readonly remaining = computed(() => this._tasks().filter(t => t.status === 'todo').length);

  constructor() {
    this.load();
  }

  private load(): void {
    this.http.get<Task[]>('/api/tasks').subscribe(tasks =>
      this._tasks.set(tasks.map(t => ({ ...t, date: new Date(t.date) }))),
    );
  }

  add(title: string, date: Date): void {
    const trimmed = title.trim();
    if (!trimmed) return;
    const body = { title: trimmed, date: formatDate(date, 'yyyy-MM-dd', 'en-US') };
    this.http.post('/api/tasks', body).subscribe(() => this.load());
  }

  setStatus(id: number, status: Status): void {
    this.http.patch(`/api/tasks/${id}`, { status }).subscribe(() => this.load());
  }

  remove(id: number): void {
    this.http.delete(`/api/tasks/${id}`).subscribe(() => this.load());
  }
}
