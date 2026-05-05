import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import {
  PRIORITY_META,
  QUADRANT_META,
  Priority,
  PriorityMeta,
  QuadrantId,
  QuadrantMeta,
  Task,
} from '../../../../core/models/task.model';

export interface TaskFormData {
  task?: Task;
  quadrant: QuadrantId;
}

export type TaskFormResult = Omit<Task, 'id' | 'createdAt'>;

interface TaskFormControls {
  title: FormControl<string>;
  description: FormControl<string>;
  dueDate: FormControl<Date | null>;
  priority: FormControl<Priority>;
  quadrant: FormControl<QuadrantId>;
}

@Component({
  selector: 'app-task-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideNativeDateAdapter()],
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css',
})
export class TaskFormComponent {
  private readonly dialogRef = inject(MatDialogRef<TaskFormComponent, TaskFormResult | null>);
  readonly data: TaskFormData = inject(MAT_DIALOG_DATA);

  readonly isEdit = !!this.data.task;
  readonly priorities: PriorityMeta[] = PRIORITY_META;
  readonly quadrantOptions: QuadrantMeta[] = Object.values(QUADRANT_META);

  readonly form = new FormGroup<TaskFormControls>({
    title: new FormControl<string>(this.data.task?.title ?? '', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(120)],
    }),
    description: new FormControl<string>(this.data.task?.description ?? '', { nonNullable: true }),
    dueDate: new FormControl<Date | null>(
      this.data.task?.dueDate ? new Date(this.data.task.dueDate + 'T00:00:00') : null,
    ),
    priority: new FormControl<Priority>(this.data.task?.priority ?? 'medium', { nonNullable: true }),
    quadrant: new FormControl<QuadrantId>(this.data.task?.quadrant ?? this.data.quadrant, {
      nonNullable: true,
    }),
  });

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const val = this.form.getRawValue();
    const result: TaskFormResult = {
      title: val.title.trim(),
      description: val.description.trim(),
      dueDate: val.dueDate ? this.toDateString(val.dueDate) : null,
      priority: val.priority,
      quadrant: val.quadrant,
    };
    this.dialogRef.close(result);
  }

  cancel(): void {
    this.dialogRef.close(null);
  }

  private toDateString(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
}
