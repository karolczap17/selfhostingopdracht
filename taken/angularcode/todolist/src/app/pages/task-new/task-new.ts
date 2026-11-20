import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { form, FormField, required, minLength } from '@angular/forms/signals';
import { TaskService } from '../../services/task-service';
import { Task, Status } from '../../models/task';
import { Panel } from '../../component/panel/panel';
import { TaskCard } from '../../task-card/task-card';

@Component({
  selector: 'app-task-new',
  imports: [FormField, Panel, TaskCard],
  templateUrl: './task-new.html',
  styleUrl: './task-new.css',
})
export class TaskNew {
  private readonly taskService = inject(TaskService);
  private readonly router = inject(Router);

  readonly statuses: Status[] = ['todo', 'done', 'postponed'];

  private readonly model = signal({
    title: '',
    date: '',
  });

  readonly taskForm = form(this.model, (p) => {
    required(p.title, { message: 'Title is required' });
    minLength(p.title, 3, { message: 'Title needs at least 3 characters' });
    required(p.date, { message: 'Pick a date' });
  });

  readonly preview = computed<Task>(() => {
    const v = this.model();
    return {
      id: 0,
      title: v.title || 'Your task title',
      date: v.date ? new Date(v.date) : new Date(),
      status: 'todo'
    };
  });

  save(event: Event): void {
    event.preventDefault();
    if (this.taskForm().invalid()) return;

    const { title, date } = this.model();
    this.taskService.add(title, new Date(date));
    this.router.navigate(['/tasks']);
  }
}