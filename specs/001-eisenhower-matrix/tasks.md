# Tasks: Eisenhower Matrix Task Manager

**Input**: Design documents from `specs/001-eisenhower-matrix/`  
**Prerequisites**: plan.md ✅, spec.md ✅, data-model.md ✅, contracts/ui-contracts.md ✅

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Angular project initialization and tooling configuration

- [ ] T001 Scaffold Angular 21 app with `ng new` into existing directory (`--standalone --routing false --style css --skip-git --force`) at repo root
- [ ] T002 Install `@angular/material @angular/cdk tailwindcss @tailwindcss/vite` via `npm install`
- [ ] T003 Run `ng add @angular/material` to configure animations and Material theme
- [ ] T004 [P] Create `tailwind.config.js` at repo root with `content: ['./src/**/*.{html,ts}']`
- [ ] T005 [P] Update `src/styles.css` with Tailwind base layers and Angular Material theme import

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core models and services that ALL user stories depend on

⚠️ **CRITICAL**: No component work can begin until this phase is complete

- [ ] T006 Create `src/app/core/models/task.model.ts` with Task interface, QuadrantId, Priority types, QUADRANT_META and PRIORITY_META constants per `data-model.md`
- [ ] T007 Create `src/app/core/services/storage.service.ts` — generic LocalStorage wrapper (`get<T>`, `set`, `remove`) with error handling for QuotaExceeded and JSON parse errors
- [ ] T008 Create `src/app/core/services/task.service.ts` — `signal<Task[]>`, four `computed()` quadrant signals, `addTask`, `updateTask`, `deleteTask`, `moveTask` methods; rehydrate from StorageService in constructor; persist on every mutation

**Checkpoint**: Foundation ready — component implementation can begin

---

## Phase 3: User Story 1 – View the Eisenhower Matrix (Priority: P1) 🎯 MVP

**Goal**: Render the 2×2 matrix with existing tasks loaded from localStorage

**Independent Test**: Open app → 4 quadrants visible with labels, colors, and any persisted tasks displayed

### Implementation for User Story 1

- [ ] T009 [P] [US1] Create `src/app/shared/pipes/priority-label.pipe.ts` — pure pipe mapping `'high'→'Alta'`, `'medium'→'Média'`, `'low'→'Baixa'`
- [ ] T010 [P] [US1] Create `src/app/features/matrix/components/task-card/task-card.component.ts` — standalone component: `cdkDrag`, displays title, due date, priority chip (Tailwind colors from PRIORITY_META); emits `edit` and `delete` events
- [ ] T011 [US1] Create `src/app/features/matrix/components/quadrant/quadrant.component.ts` — standalone component: `cdkDropList`, quadrant header with label/description/badge, renders `TaskCardComponent` list, emits `addTask`/`editTask` events
- [ ] T012 [US1] Create `src/app/features/matrix/matrix.component.ts` — standalone component: 2×2 Tailwind grid, `cdkDropListGroup`, renders 4 `QuadrantComponent`s using `taskService.doTasks()` / `scheduleTasks()` etc., handles `(cdkDropListDropped)`
- [ ] T013 [US1] Update `src/app/app.component.ts` to be standalone and render `MatrixComponent`; update `src/app/app.config.ts` with `provideAnimationsAsync()`; update `src/app/app.routes.ts` with root route

**Checkpoint**: US1 complete — matrix renders, tasks from localStorage appear, quadrant colors/labels correct

---

## Phase 4: User Story 2 – Create, Edit, and Delete Tasks (Priority: P2)

**Goal**: Full task CRUD through a Material dialog form

**Independent Test**: Click "Add task" → form opens → fill title + priority → save → card appears; edit card → update title → save → card updates; delete card → card removed

### Implementation for User Story 2

- [ ] T014 [US2] Create `src/app/features/matrix/components/task-form/task-form.component.ts` — standalone `MatDialog` content: reactive form with `title` (required, maxLength 120), `description`, `dueDate` (MatDatepicker), `priority` (MatSelect); inject `MAT_DIALOG_DATA: TaskFormData`; close with `Task | null`
- [ ] T015 [US2] Wire "Add task" button in `QuadrantComponent` to emit `addTask` event; handle in `MatrixComponent` by opening `MatDialog` with `TaskFormComponent`; on dialog close call `taskService.addTask()`
- [ ] T016 [US2] Wire "Edit" button in `TaskCardComponent` to emit `edit` event; handle in `MatrixComponent` by opening `MatDialog` with pre-filled data; on dialog close call `taskService.updateTask()`
- [ ] T017 [US2] Wire "Delete" button in `TaskCardComponent` to emit `delete` event; handle in `MatrixComponent` by calling `taskService.deleteTask(id)`

**Checkpoint**: US2 complete — full CRUD works, tasks persist across page refresh

---

## Phase 5: User Story 3 – Drag Tasks Between Quadrants (Priority: P3)

**Goal**: Move tasks between quadrants via drag-and-drop

**Independent Test**: Drag a card from "Fazer" and drop on "Agendar" → card moves → persisted in localStorage

### Implementation for User Story 3

- [ ] T018 [US3] Configure `cdkDropList` on `QuadrantComponent` with `[id]="quadrantId"` and `[cdkDropListData]="tasks"`; configure `cdkDrag` on `TaskCardComponent` with `[cdkDragData]="task"`
- [ ] T019 [US3] Implement `(cdkDropListDropped)` handler in `MatrixComponent`: extract `targetQuadrantId` from `event.container.id`, call `taskService.moveTask(event.item.data.id, targetQuadrantId)` only if quadrant changed
- [ ] T020 [US3] Add drag visual feedback: `cdkDragPreview` placeholder styling in `task-card.component.css` (opacity 0.5 on source, drop zone highlight on hover)

**Checkpoint**: US3 complete — drag-and-drop works between all quadrants, state persists

---

## Phase 6: User Story 4 – Persist Tasks Across Sessions (Priority: P4)

**Goal**: All mutations are automatically saved to localStorage

**Independent Test**: Create task → reload page → task still present in correct quadrant

> **Note**: Core persistence is already implemented in T007–T008 (StorageService + TaskService). This phase validates and hardens it.

### Implementation for User Story 4

- [ ] T021 [US4] Verify `TaskService` calls `StorageService.set('mtm_tasks', ...)` in `addTask`, `updateTask`, `deleteTask`, and `moveTask`
- [ ] T022 [US4] Verify `TaskService` constructor calls `StorageService.get<Task[]>('mtm_tasks')` and initialises the signal with the result (or `[]` on null/error)
- [ ] T023 [US4] Handle edge case: if parsed data is not an array, log warning and fall back to `[]`

**Checkpoint**: US4 complete — full persistence cycle validated

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final styling, responsive layout, and documentation

- [ ] T024 [P] Apply responsive Tailwind grid in `MatrixComponent`: `grid-cols-1 sm:grid-cols-2` with `gap-4 p-4`
- [ ] T025 [P] Add empty-state message in `QuadrantComponent` when `tasks.length === 0` (e.g., "Sem tarefas aqui")
- [ ] T026 [P] Style due date in `TaskCardComponent`: show warning icon + `text-red-500` when date is in the past
- [ ] T027 Update `src/app/app.component.html` with a sticky header/toolbar (app title "Matriz de Eisenhower" + subtitle)
- [ ] T028 Update `.github/copilot-instructions.md` SPECKIT pointer to `specs/001-eisenhower-matrix/plan.md`
- [ ] T029 Commit all work on `001-eisenhower-matrix` branch

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundational)**: Depends on Phase 1 — BLOCKS all component work
- **Phase 3 (US1)**: Depends on Phase 2 — T009 and T010 can run in parallel
- **Phase 4 (US2)**: Depends on Phase 3 (T012 complete)
- **Phase 5 (US3)**: Depends on Phase 4 (components fully wired)
- **Phase 6 (US4)**: Depends on Phase 2 (TaskService) — validate after US3
- **Phase 7 (Polish)**: Depends on all user stories complete

### Parallel Opportunities

- T004 and T005 can run in parallel (different files)
- T009 and T010 can run in parallel (different files)
- T024, T025, T026 can run in parallel (different files/components)

---

## Implementation Strategy

### MVP (Phase 1 → Phase 2 → Phase 3)

1. Complete Setup (T001–T005)
2. Complete Foundational (T006–T008)
3. Complete US1 (T009–T013) — matrix renders with existing data
4. **STOP and VALIDATE** — visible matrix before adding CRUD

### Full Delivery (sequential)

T001 → T002 → T003 → T004,T005 → T006 → T007 → T008 → T009,T010 → T011 → T012 → T013 → T014 → T015 → T016 → T017 → T018 → T019 → T020 → T021 → T022 → T023 → T024,T025,T026 → T027 → T028 → T029
