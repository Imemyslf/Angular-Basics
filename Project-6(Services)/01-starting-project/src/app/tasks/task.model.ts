import { InjectionToken, Provider } from '@angular/core';

export type TaskStatus = 'OPEN' | 'IN_PROGRESS' | 'DONE';

type TaskStatusType = {
  value: 'open' | 'in-progress' | 'done';
  taskStatus: TaskStatus;
  text: 'Open' | 'In Progress' | 'Completed';
};

export const TASK_STATUS_OPTIONS = new InjectionToken<TaskStatusType[]>(
  'task-status-options'
);

export const TasksStatusOption: TaskStatusType[] = [
  {
    value: 'open',
    taskStatus: 'OPEN',
    text: 'Open',
  },
  {
    value: 'in-progress',
    taskStatus: 'IN_PROGRESS',
    text: 'In Progress',
  },
  {
    value: 'done',
    taskStatus: 'DONE',
    text: 'Completed',
  },
];

export const tasksStatusOptionsProvider: Provider = {
  provide: TASK_STATUS_OPTIONS,
  useValue: TasksStatusOption,
};

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
}
