# Copilot Instructions — matrix-task-manager

## Commands

```bash
npm install          # install dependencies
ng serve             # dev server at http://localhost:4200
ng build             # production build → dist/
ng test              # unit tests (Karma/Jasmine)
ng test --include="**/task.service.spec.ts"  # single test file
ng lint              # ESLint
```

## Architecture

Feature-based modular structure under `src/app/`:

```
core/
  models/task.model.ts          # Task, QuadrantId ('do'|'schedule'|'delegate'|'delete'), Priority
  services/
    storage.service.ts          # Generic LocalStorage wrapper (get<T>/set/remove)
    task.service.ts             # signal<Task[]> source of truth + CRUD
features/
  matrix/
    matrix.component.ts         # 2×2 grid host; owns cdkDropListGroup
    components/
      quadrant/                 # cdkDropList per quadrant; shows header + task list
      task-card/                # cdkDrag item; renders title, due date, priority chip
      task-form/                # MatDialog reactive form for create and edit
shared/
  pipes/priority-label.pipe.ts  # 'high' → 'Alta', etc.
```

All components are **standalone** (no NgModules).

## Key Conventions

### State management — Signals only
- `TaskService` holds a single `signal<Task[]>`. No RxJS BehaviorSubject or store library.
- Per-quadrant lists are `computed()` signals: `computed(() => this.tasks().filter(t => t.quadrant === id))`.
- Every mutating method (`addTask`, `updateTask`, `deleteTask`, `moveTask`) calls `StorageService` immediately after updating the signal.

### Persistence
- `StorageService` is a thin wrapper; all persistence logic lives in `TaskService`.
- Key used in localStorage: `'mtm_tasks'`.
- Rehydration happens inside `TaskService` constructor via `StorageService.get<Task[]>`.

### Drag-and-drop
- `MatrixComponent` template has `cdkDropListGroup`.
- Each `QuadrantComponent` has `cdkDropList [cdkDropListData]="quadrantTasks()"`.
- `(cdkDropListDropped)` is handled in `MatrixComponent`; it calls `taskService.moveTask(item.id, targetQuadrantId)`.

### Styling
- Angular Material for components (dialogs, form fields, buttons, chips, date picker, icons).
- Tailwind CSS for layout, spacing, and quadrant accent colors (not for overriding Material internals).
- Custom Material palette is defined in `styles.css` using `mat.define-theme`.

### Task model
```typescript
export type QuadrantId = 'do' | 'schedule' | 'delegate' | 'delete';
export type Priority    = 'high' | 'medium' | 'low';

export interface Task {
  id:          string;       // crypto.randomUUID()
  title:       string;
  description: string;
  dueDate:     string | null; // ISO date string
  priority:    Priority;
  quadrant:    QuadrantId;
  createdAt:   string;        // ISO timestamp
}
```

<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan
at `specs/001-eisenhower-matrix/plan.md`
<!-- SPECKIT END -->
