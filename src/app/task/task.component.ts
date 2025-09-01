import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../shared/interfaces/task.interface';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule], // para usar *ngIf no template
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.scss']
})
export class TaskComponent {
  @Input() task!: Task;
}
