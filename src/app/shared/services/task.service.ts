import { Injectable } from '@angular/core';
import { Task } from '../interfaces/task.interface';
import { v4 as uuid } from 'uuid';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasks: Task[] = [];

  constructor() {
    // Tarefas iniciais
    this.tasks = [
      { id: uuid(), title: 'Comprar materiais', status: 'todo' },
      { id: uuid(), title: 'Desenvolver componente Column', status: 'doing' },
      { id: uuid(), title: 'Testar TaskComponent', status: 'done' },
    ];
  }

  getTasks() {
    return this.tasks;
  }

  addTask(title: string, status: 'todo' | 'doing' | 'done') {
    const newTask: Task = { id: uuid(), title, status };
    this.tasks.push(newTask);
  }

  updateTaskStatus(id: string, status: 'todo' | 'doing' | 'done') {
    const task = this.tasks.find(t => t.id === id);
    if (task) task.status = status;
  }

  deleteTask(id: string) {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }
}
