# UI Contracts: Eisenhower Matrix Components

## MatrixComponent

**Selector**: `app-matrix`  
**Role**: Top-level layout host; owns `cdkDropListGroup` and drag-drop event handling.

```typescript
// No @Input() — fetches all data from TaskService directly
// No @Output()

// Template responsibilities:
// - 2×2 CSS grid
// - Renders <app-quadrant> × 4, passing quadrantId and tasks()
// - Handles (cdkDropListDropped) event
// - Opens TaskFormComponent dialog for new tasks
```

---

## QuadrantComponent

**Selector**: `app-quadrant`  
**Role**: A single cdkDropList zone with a header and task list.

```typescript
@Input({ required: true }) quadrantId: QuadrantId;
@Input({ required: true }) tasks: Task[];

@Output() addTask   = new EventEmitter<QuadrantId>();
@Output() editTask  = new EventEmitter<Task>();

// Template responsibilities:
// - cdkDropList with [id]="quadrantId" and [cdkDropListData]="tasks"
// - Header: accent-colored label, description, badge count
// - <app-task-card> × tasks.length
// - Add task FAB/button emitting addTask
```

---

## TaskCardComponent

**Selector**: `app-task-card`  
**Role**: A single cdkDrag item representing one task.

```typescript
@Input({ required: true }) task: Task;

@Output() edit   = new EventEmitter<Task>();
@Output() delete = new EventEmitter<string>(); // emits task.id

// Template responsibilities:
// - cdkDrag with [cdkDragData]="task"
// - Title text
// - Optional due date row (with warning color if past)
// - Priority chip (Tailwind color from PRIORITY_META)
// - Edit icon button → emit edit(task)
// - Delete icon button → emit delete(task.id)
```

---

## TaskFormComponent

**Selector**: used as MatDialog content only (no selector needed in templates)  
**Role**: Modal reactive form for create and edit.

```typescript
// Injected via MAT_DIALOG_DATA:
export interface TaskFormData {
  task?:     Task;       // undefined → create mode; defined → edit mode
  quadrant:  QuadrantId; // pre-selected quadrant (used in create mode)
}

// MatDialogRef<TaskFormComponent, Task | null>
// Closes with Task on save, null on cancel

// Form fields:
// - title:       FormControl<string>   required, maxLength 120
// - description: FormControl<string>   optional
// - dueDate:     FormControl<Date|null> optional, MatDatepicker
// - priority:    FormControl<Priority>  required, default 'medium'
```

---

## TaskService (not a component — service contract)

```typescript
// Public API consumed by MatrixComponent and QuadrantComponent

readonly tasks:         Signal<Task[]>
readonly doTasks:       Signal<Task[]>
readonly scheduleTasks: Signal<Task[]>
readonly delegateTasks: Signal<Task[]>
readonly deleteTasks:   Signal<Task[]>

addTask(partial: Omit<Task, 'id' | 'createdAt'>): void
updateTask(id: string, changes: Partial<Omit<Task, 'id' | 'createdAt'>>): void
deleteTask(id: string): void
moveTask(id: string, quadrant: QuadrantId): void
```
