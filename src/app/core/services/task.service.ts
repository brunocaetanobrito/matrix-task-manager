import { Injectable, Signal, computed, inject, signal } from '@angular/core';

import { QuadrantId, Task } from '../models/task.model';
import { StorageService } from './storage.service';

const STORAGE_KEY = 'mtm_tasks';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly storage = inject(StorageService);
  private readonly _tasks = signal<Task[]>([]);

  readonly tasks: Signal<Task[]> = this._tasks.asReadonly();
  readonly doTasks: Signal<Task[]> = computed(() => this._tasks().filter(t => t.quadrant === 'do'));
  readonly scheduleTasks: Signal<Task[]> = computed(() => this._tasks().filter(t => t.quadrant === 'schedule'));
  readonly delegateTasks: Signal<Task[]> = computed(() => this._tasks().filter(t => t.quadrant === 'delegate'));
  readonly deleteTasks: Signal<Task[]> = computed(() => this._tasks().filter(t => t.quadrant === 'delete'));

  constructor() {
    const saved = this.storage.get<Task[]>(STORAGE_KEY);
    if (saved?.length) {
      this._tasks.set(saved);
    }
  }

  addTask(partial: Omit<Task, 'id' | 'createdAt'>): void {
    const task: Task = {
      ...partial,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    this._tasks.update(tasks => [...tasks, task]);
    this.persist();
  }

  updateTask(id: string, changes: Partial<Omit<Task, 'id' | 'createdAt'>>): void {
    this._tasks.update(tasks => tasks.map(t => (t.id === id ? { ...t, ...changes } : t)));
    this.persist();
  }

  deleteTask(id: string): void {
    this._tasks.update(tasks => tasks.filter(t => t.id !== id));
    this.persist();
  }

  moveTask(id: string, quadrant: QuadrantId): void {
    this.updateTask(id, { quadrant });
  }

  private persist(): void {
    this.storage.set(STORAGE_KEY, this._tasks());
  }
}
