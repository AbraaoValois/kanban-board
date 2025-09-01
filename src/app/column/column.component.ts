import { Component, Input, OnInit, inject } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common'; // precisa para *ngFor, *ngIf e titlecase
import { TaskComponent } from '../task/task.component';
import { Task } from '../shared/interfaces/task.interface';
import { TaskService } from '../shared/services/task.service';

@Component({
  selector: 'app-column',
  standalone: true, // ⚡️ torna o component standalone
  imports: [CommonModule, TaskComponent, TitleCasePipe], // importa módulos/components necessários
  templateUrl: './column.component.html',
  styleUrls: ['./column.component.scss']
})
export class ColumnComponent implements OnInit {
  @Input() status!: 'todo' | 'doing' | 'done';
  tasks: Task[] = [];

  private taskService = inject(TaskService);

  ngOnInit(): void {
    this.tasks = this.taskService.getTasks().filter(t => t.status === this.status);
  }
}
