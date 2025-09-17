import { Component, inject, signal, computed } from '@angular/core';

import { TaskItemComponent } from './task-item/task-item.component';
// import { TaskService } from '../tasks.service';
import { TaskServiceToken } from '../../../main';
import {
  TASK_STATUS_OPTIONS,
  // TASK_STATUS_OPTIONS,
  // TasksStatusOption,
  tasksStatusOptionsProvider,
} from '../task.model';

@Component({
  selector: 'app-tasks-list',
  standalone: true,
  templateUrl: './tasks-list.component.html',
  styleUrl: './tasks-list.component.css',
  imports: [TaskItemComponent],
  providers: [tasksStatusOptionsProvider],
})
export class TasksListComponent {
  private taskService = inject(TaskServiceToken);
  private selectedFilter = signal<string>('all');
  tasksStatusOption = inject(TASK_STATUS_OPTIONS);
  // constructor(private taskService: TaskService) {}
  // tasks = this.taskService.allTasks;
  tasks = computed(() => {
    switch (this.selectedFilter()) {
      case 'open':
        return this.taskService
          .allTasks()
          .filter((task) => task.status === 'OPEN');
      case 'in-progress':
        return this.taskService
          .allTasks()
          .filter((task) => task.status === 'IN_PROGRESS');
      case 'done':
        return this.taskService
          .allTasks()
          .filter((task) => task.status === 'DONE');
      default:
        return this.taskService.allTasks();
    }
  });
  tasksStatusProvider: any;

  onChangeTasksFilter(filter: string) {
    this.selectedFilter.set(filter);
  }
}
