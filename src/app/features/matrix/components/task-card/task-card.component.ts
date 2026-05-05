import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

import { CdkDrag } from '@angular/cdk/drag-drop';
import { NgClass } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

import { PRIORITY_META, PriorityMeta, Task } from '../../../../core/models/task.model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CdkDrag, NgClass, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.css',
})
export class TaskCardComponent {
  @Input({ required: true }) task!: Task;
  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<string>();

  get priorityMeta(): PriorityMeta {
    return PRIORITY_META.find(p => p.value === this.task.priority)!;
  }

  get isDueDatePast(): boolean {
    if (!this.task.dueDate) return false;
    return new Date(this.task.dueDate + 'T23:59:59') < new Date();
  }

  get formattedDueDate(): string | null {
    if (!this.task.dueDate) return null;
    return new Date(this.task.dueDate + 'T00:00:00').toLocaleDateString('pt-BR');
  }
}
