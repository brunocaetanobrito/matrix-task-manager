import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, inject } from '@angular/core';

import { CdkDragDrop, CdkDropList } from '@angular/cdk/drag-drop';
import { NgClass } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { QUADRANT_META, QuadrantId, QuadrantMeta, Task } from '../../../../core/models/task.model';
import { TaskService } from '../../../../core/services/task.service';
import { TaskCardComponent } from '../task-card/task-card.component';

@Component({
  selector: 'app-quadrant',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CdkDropList, NgClass, MatButtonModule, MatIconModule, TaskCardComponent],
  templateUrl: './quadrant.component.html',
  styleUrl: './quadrant.component.css',
})
export class QuadrantComponent {
  @Input({ required: true }) quadrantId!: QuadrantId;
  @Input({ required: true }) tasks!: Task[];

  @Output() addTask = new EventEmitter<QuadrantId>();
  @Output() editTask = new EventEmitter<Task>();
  @Output() taskDropped = new EventEmitter<CdkDragDrop<Task[]>>();

  private readonly taskService = inject(TaskService);

  get meta(): QuadrantMeta {
    return QUADRANT_META[this.quadrantId];
  }

  onDrop(event: CdkDragDrop<Task[]>): void {
    this.taskDropped.emit(event);
  }

  onDeleteTask(taskId: string): void {
    this.taskService.deleteTask(taskId);
  }
}
