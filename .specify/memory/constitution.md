<!-- Sync Impact Report
  Version change: template → 1.0.0
  Added sections: Core Principles (5), Technology Stack, Development Workflow, Governance
  Templates updated: plan-template.md (no changes needed), spec-template.md (no changes needed)
-->

# matrix-task-manager Constitution

## Core Principles

### I. Signals-Only State (NON-NEGOTIABLE)
All reactive state MUST be managed exclusively via Angular Signals (`signal`, `computed`, `effect`).
RxJS `BehaviorSubject`, `Subject`, or `Observable` MUST NOT be used as state containers.
`TaskService` exposes a single `signal<Task[]>` as the source of truth; per-quadrant lists MUST be `computed()` derivations.

### II. Standalone Components
Every Angular component, directive, and pipe MUST be declared as `standalone: true`.
NgModules MUST NOT be created. Imports are declared directly on each component.

### III. Feature-Based Modular Structure
Source code MUST be organized by feature under `src/app/features/`.
Cross-feature shared utilities live in `src/app/shared/`.
Cross-feature singletons (models, services) live in `src/app/core/`.
A file MUST NOT reach across feature boundaries except through `core/` or `shared/`.

### IV. LocalStorage as Persistence Layer
The application MUST persist all tasks to `localStorage` under key `mtm_tasks`.
Persistence logic MUST live exclusively in `TaskService` (not in components).
`StorageService` MUST be a stateless, generic wrapper — it MUST NOT hold any business logic.
On app initialisation, `TaskService` MUST rehydrate state from `StorageService`.

### V. Clean, Minimalistic UI
UI MUST use Angular Material for interactive components (dialogs, form fields, buttons, chips, date picker).
Layout, spacing, and quadrant accent colors MUST use Tailwind CSS utility classes.
Tailwind MUST NOT override Angular Material component internals.
Quadrant accent palette: Do = red-600, Schedule = blue-600, Delegate = yellow-500, Delete = gray-500.

## Technology Stack

- **Framework**: Angular 21, TypeScript 5.x strict mode
- **State**: Angular Signals — no external store library
- **Drag-and-Drop**: `@angular/cdk/drag-drop`
- **UI**: Angular Material + Tailwind CSS
- **Persistence**: Browser `localStorage` — no backend
- **Build**: Angular CLI 21 (`ng serve` / `ng build`)
- **Tests**: Karma + Jasmine (Angular default)

## Development Workflow

1. All new features start with spec artifacts in `specs/<branch>/` before any source code.
2. Spec order: `constitution.md` → `spec.md` → `plan.md` → `tasks.md` → implementation.
3. Each task from `tasks.md` MUST be committed as a logical unit.
4. `copilot-instructions.md` MUST remain in sync with the actual build commands.

## Governance

This constitution supersedes all other development practices.
Amendments require updating this file, incrementing the version, and updating `LAST_AMENDED_DATE`.
All pull requests MUST be verified for compliance with the five Core Principles before merge.

**Version**: 1.0.0 | **Ratified**: 2026-05-04 | **Last Amended**: 2026-05-04
