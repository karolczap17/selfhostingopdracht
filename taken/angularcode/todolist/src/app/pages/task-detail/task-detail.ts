import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { TaskService } from '../../services/task-service';
import { Status } from '../../models/task';
import { Panel } from '../../component/panel/panel';

@Component({
  selector: 'app-task-detail',
  imports: [RouterLink, DatePipe, Panel],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css',
})
export class TaskDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly taskService = inject(TaskService);

  readonly statuses: Status[] = ['todo', 'done', 'postponed'];

  private readonly id = toSignal(
    this.route.paramMap.pipe(map(p => Number(p.get('id')))),
    { initialValue: NaN },
  );

  // Zoekt de taak in de gedeelde lijst; undefined als hij niet bestaat
  readonly task = computed(() =>
    this.taskService.tasks().find(t => t.id === this.id()),
  );

  setStatus(status: Status): void {
    const t = this.task();
    if (t) this.taskService.setStatus(t.id, status);
  }

  remove(): void {
    const t = this.task();
    if (!t) return;
    this.taskService.remove(t.id);
    this.router.navigate(['/tasks']);
  }
}