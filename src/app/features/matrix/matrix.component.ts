import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { CdkDragDrop, CdkDropListGroup } from '@angular/cdk/drag-drop';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';

import { QUADRANT_META, QuadrantId, QuadrantMeta, Task } from '../../core/models/task.model';
import { TaskService } from '../../core/services/task.service';
import { QuadrantComponent } from './components/quadrant/quadrant.component';
import { TaskFormComponent, TaskFormData, TaskFormResult } from './components/task-form/task-form.component';

@Component({
  selector: 'app-matrix',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CdkDropListGroup, MatButtonModule, MatIconModule, MatToolbarModule, QuadrantComponent],
  templateUrl: './matrix.component.html',
  styleUrl: './matrix.component.css',
})
export class MatrixComponent {
  private readonly dialog = inject(MatDialog);
  private readonly taskService = inject(TaskService);

  readonly quadrants: QuadrantMeta[] = [
    QUADRANT_META.do,
    QUADRANT_META.schedule,
    QUADRANT_META.delegate,
    QUADRANT_META.delete,
  ];

  readonly taskMap = {
    do: this.taskService.doTasks,
    schedule: this.taskService.scheduleTasks,
    delegate: this.taskService.delegateTasks,
    delete: this.taskService.deleteTasks,
  };

  onTaskDropped(event: CdkDragDrop<Task[]>): void {
    if (event.previousContainer !== event.container) {
      const task = event.item.data as Task;
      this.taskService.moveTask(task.id, event.container.id as QuadrantId);
    }
  }

  openAddTask(quadrantId: QuadrantId): void {
    this.dialog
      .open<TaskFormComponent, TaskFormData, TaskFormResult | null>(TaskFormComponent, {
        data: { quadrant: quadrantId },
        width: '480px',
      })
      .afterClosed()
      .subscribe(result => {
        if (result) this.taskService.addTask(result);
      });
  }

  openEditTask(task: Task): void {
    this.dialog
      .open<TaskFormComponent, TaskFormData, TaskFormResult | null>(TaskFormComponent, {
        data: { task, quadrant: task.quadrant },
        width: '480px',
      })
      .afterClosed()
      .subscribe(result => {
        if (result) this.taskService.updateTask(task.id, result);
      });
  }
}
