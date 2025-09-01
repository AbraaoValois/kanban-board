import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColumnComponent } from '../column/column.component';


@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CommonModule, ColumnComponent], // importa ColumnComponent para usar <app-column>
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.scss']
})
export class BoardComponent {}
