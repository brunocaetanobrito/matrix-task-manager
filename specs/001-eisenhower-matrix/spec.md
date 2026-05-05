# Feature Specification: Eisenhower Matrix Task Manager

**Feature Branch**: `001-eisenhower-matrix`  
**Created**: 2026-05-04  
**Status**: Draft  
**Input**: User description: "Create a modern web application based on the Eisenhower Matrix for task prioritization. Angular 21, TypeScript, Signals, Angular Material + Tailwind CSS. Features: 2x2 grid (Do, Schedule, Delegate, Delete), drag-and-drop between quadrants, task creation (title, description, due date, priority), LocalStorage persistence."

---

## User Scenarios & Testing

### User Story 1 – View the Eisenhower Matrix (Priority: P1)

As a user, I want to see a 2×2 matrix with four clearly labeled quadrants so I can understand how my tasks are organized by urgency and importance.

**Why this priority**: This is the core view of the application. Without it, no other feature is visible or testable.

**Independent Test**: Open the app — four quadrants (Do, Schedule, Delegate, Delete) are visible in a 2×2 grid. Each quadrant has a distinct label and accent color. The app loads with any previously saved tasks already displayed.

**Acceptance Scenarios**:

1. **Given** the app loads, **When** the user visits the root URL, **Then** a 2×2 grid with quadrants "Fazer" (Do), "Agendar" (Schedule), "Delegar" (Delegate), and "Eliminar" (Delete) is displayed.
2. **Given** tasks exist in localStorage, **When** the app loads, **Then** each task appears in the correct quadrant without user action.
3. **Given** no tasks exist, **When** the app loads, **Then** each quadrant shows an empty state with a visible "Add task" button.

---

### User Story 2 – Create, Edit, and Delete Tasks (Priority: P2)

As a user, I want to create tasks with a title, description, due date, and priority, and be able to edit or delete them at any time.

**Why this priority**: Viewing the matrix is worthless without the ability to populate it with tasks.

**Independent Test**: Click "Add task" on any quadrant → fill the form → save → task card appears in the quadrant. Click edit on a card → form opens pre-filled → change title → save → card updates. Click delete → card removed.

**Acceptance Scenarios**:

1. **Given** a quadrant is visible, **When** the user clicks "Add task", **Then** a dialog opens with fields: title (required), description, due date (date picker), priority (select: High/Medium/Low).
2. **Given** the form is filled, **When** the user clicks "Save", **Then** the dialog closes and a new task card appears in the target quadrant.
3. **Given** title is empty, **When** the user clicks "Save", **Then** a validation error is shown and the dialog stays open.
4. **Given** a task card is visible, **When** the user clicks the edit icon, **Then** the same dialog opens pre-filled with the task's current data.
5. **Given** a task card is visible, **When** the user clicks the delete icon and confirms, **Then** the card is removed immediately.

---

### User Story 3 – Drag Tasks Between Quadrants (Priority: P3)

As a user, I want to drag a task from one quadrant and drop it into another to reprioritize it.

**Why this priority**: Drag-and-drop is the key UX differentiator; however, all other features must work before this interaction layer is added.

**Independent Test**: Drag a task card from "Fazer" and drop it on "Agendar" → card moves to "Agendar" → task.quadrant updated in localStorage.

**Acceptance Scenarios**:

1. **Given** a task card is in quadrant A, **When** the user drags it over quadrant B and releases, **Then** the card appears in quadrant B and quadrant A is empty of that card.
2. **Given** a successful drop, **When** the user reloads the page, **Then** the task is still in quadrant B (persisted).
3. **Given** a drag starts, **When** the user releases over the same quadrant, **Then** the card returns to its original position.

---

### User Story 4 – Persist Tasks Across Sessions (Priority: P4)

As a user, I want my tasks to be automatically saved so I don't lose them when I close the browser.

**Why this priority**: Persistence is a background concern; the UI works without it, but it is essential for long-term usefulness.

**Independent Test**: Create a task, close the tab, reopen the app — the task is still present in the correct quadrant.

**Acceptance Scenarios**:

1. **Given** a task is created/edited/moved, **When** any mutation occurs, **Then** the updated task list is written to `localStorage['mtm_tasks']` immediately.
2. **Given** tasks exist in `localStorage['mtm_tasks']`, **When** the app initialises, **Then** `TaskService` rehydrates the signal from localStorage before the first render.
3. **Given** a task is deleted, **When** the deletion is confirmed, **Then** the task is removed from localStorage.

---

### Edge Cases

- What happens when a task's due date is in the past? → Display the due date in red/warning color; no blocking.
- What happens when localStorage is full? → `StorageService.set()` catches the `QuotaExceededError` and logs a console warning; tasks remain in memory for the session.
- What happens when localStorage contains corrupt JSON? → `StorageService.get()` returns `null` on parse failure; `TaskService` initialises with an empty array.
- What happens on mobile with no drag-and-drop support? → Task cards show a "Move to…" context menu as fallback (post-MVP, out of scope for P1–P4).

---

## Requirements

### Functional Requirements

- **FR-001**: System MUST display a 2×2 Eisenhower Matrix with quadrants: Do, Schedule, Delegate, Delete.
- **FR-002**: System MUST allow creating a task with title (required), description (optional), due date (optional), and priority (High/Medium/Low).
- **FR-003**: System MUST allow editing all fields of an existing task.
- **FR-004**: System MUST allow deleting a task with immediate visual removal.
- **FR-005**: System MUST allow dragging a task card from any quadrant to any other quadrant.
- **FR-006**: System MUST persist all task mutations to `localStorage['mtm_tasks']` synchronously.
- **FR-007**: System MUST rehydrate tasks from localStorage on app initialisation.
- **FR-008**: Each quadrant MUST display a badge showing the count of tasks it contains.
- **FR-009**: Task cards MUST display title, optional due date, and a color-coded priority chip.

### Key Entities

- **Task**: id (UUID), title, description, dueDate (ISO string | null), priority (high|medium|low), quadrant (do|schedule|delegate|delete), createdAt (ISO timestamp)
- **Quadrant**: identifier, display label, accent color, urgency/importance axes

---

## Success Criteria

### Measurable Outcomes

- **SC-001**: App loads and renders the matrix in under 1 second on localhost.
- **SC-002**: A user can create, view, edit, delete, and move a task in under 30 seconds from first load.
- **SC-003**: Tasks persist across hard page refreshes without any server dependency.
- **SC-004**: The UI is fully functional on viewport widths ≥ 375 px (mobile) and ≥ 1024 px (desktop).

---

## Assumptions

- The application is a single-page, client-side-only app — no authentication, no backend.
- Portuguese locale for UI labels (consistent with the project README).
- Angular Material date picker uses the browser locale for date formatting.
- Drag-and-drop uses `@angular/cdk/drag-drop`; no third-party DnD library.
- No i18n infrastructure — labels are hardcoded in Portuguese.
