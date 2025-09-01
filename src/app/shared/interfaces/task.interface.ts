// src/app/shared/interfaces/task.interface.ts
export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'doing' | 'done';
}