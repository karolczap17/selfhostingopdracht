import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { TaskCard } from '../../task-card/task-card';
import { Status } from '../../models/task';
import { TaskService } from '../../services/task-service';
import { Panel } from '../../component/panel/panel';


type Filter = Status | 'all';

@Component({
  selector: 'app-task-list',
  imports: [RouterLink, TaskCard, Panel],
  templateUrl: './overview.html',
  styleUrl: './overview.css',
})
export class Overview {
  private readonly taskService = inject(TaskService);
  private readonly route = inject(ActivatedRoute);

  readonly statuses: Filter[] = ['all', 'todo', 'done', 'postponed'];
  readonly total = this.taskService.total;

  private readonly statusParam = toSignal(
    this.route.queryParamMap.pipe(map(p => p.get('status'))),
    { initialValue: null },
  );

  readonly activeStatus = computed<Filter>(() => {
    const s = this.statusParam();
    return s === 'todo' || s === 'done' || s === 'postponed' ? s : 'all';
  });

  readonly filtered = computed(() => {
    const status = this.activeStatus();
    const tasks = this.taskService.tasks();
    return status === 'all' ? tasks : tasks.filter(t => t.status === status);
  });
}