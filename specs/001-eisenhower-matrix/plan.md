# Implementation Plan: Eisenhower Matrix Task Manager

**Branch**: `001-eisenhower-matrix` | **Date**: 2026-05-04 | **Spec**: `specs/001-eisenhower-matrix/spec.md`

## Summary

Build a client-side Angular 21 SPA implementing the Eisenhower Matrix with drag-and-drop quadrant management, full task CRUD, and localStorage persistence. State is managed exclusively via Angular Signals; no backend is required.

## Technical Context

**Language/Version**: TypeScript 5.x, Angular 21  
**Primary Dependencies**: `@angular/material`, `@angular/cdk/drag-drop`, `tailwindcss`  
**Storage**: Browser `localStorage` under key `mtm_tasks`  
**Testing**: Karma + Jasmine (Angular default)  
**Target Platform**: Modern browsers (Chrome 120+, Firefox 120+, Safari 17+)  
**Project Type**: Single-page web application  
**Performance Goals**: < 1s initial load on localhost, < 100ms drag interaction latency  
**Constraints**: Offline-capable, no backend, no auth  
**Scale/Scope**: Personal productivity tool, < 200 tasks per user

## Constitution Check

| Principle | Status | Notes |
|---|---|---|
| I. Signals-Only State | ✅ PASS | `TaskService` uses `signal<Task[]>` and `computed()` |
| II. Standalone Components | ✅ PASS | All components use `standalone: true` |
| III. Feature-Based Structure | ✅ PASS | `core/` `features/matrix/` `shared/` layout |
| IV. LocalStorage Persistence | ✅ PASS | `StorageService` wrapper + `TaskService` mutation hooks |
| V. Clean UI | ✅ PASS | Angular Material + Tailwind, no style overrides of Material internals |

## Project Structure

### Documentation (this feature)

```text
specs/001-eisenhower-matrix/
├── spec.md              ← User stories and acceptance criteria
├── plan.md              ← This file
├── data-model.md        ← Task entity, types, constants
├── contracts/
│   └── ui-contracts.md  ← Component input/output contracts
└── tasks.md             ← Actionable task checklist
```

### Source Code

```text
src/
  app/
    core/
      models/
        task.model.ts          # Task, QuadrantId, Priority, QUADRANT_META
      services/
        storage.service.ts     # Generic localStorage wrapper
        task.service.ts        # signal<Task[]> + computed + CRUD
    features/
      matrix/
        matrix.component.ts    # 2×2 grid host + cdkDropListGroup
        components/
          quadrant/
            quadrant.component.ts   # cdkDropList + header + badge
          task-card/
            task-card.component.ts  # cdkDrag + priority chip + actions
          task-form/
            task-form.component.ts  # MatDialog reactive form
    shared/
      pipes/
        priority-label.pipe.ts # 'high'→'Alta', 'medium'→'Média', 'low'→'Baixa'
  app.component.ts
  app.config.ts
  app.routes.ts
  styles.css
```

## Phase 0: Research (resolved)

All technical decisions are pre-resolved from prior project setup:

| Decision | Choice | Rationale |
|---|---|---|
| State management | Angular Signals | Constitution Principle I; no external deps needed |
| Drag-and-drop | `@angular/cdk/drag-drop` | First-party Angular lib, works with Signals |
| Dialog | `MatDialog` | First-party Material; handles accessibility and animations |
| Date input | `MatDatepicker` | Material-native; consistent UX |
| Priority display | `MatChip` | Visual color-coding; semantic HTML |
| CSS approach | Tailwind utilities + Material theme | Tailwind for layout; Material for components |

## Phase 1: Design & Contracts

See `data-model.md` for entity definitions.
See `contracts/ui-contracts.md` for component I/O contracts.

### Key Interaction Flow

```
MatrixComponent (cdkDropListGroup)
  └── QuadrantComponent × 4 (cdkDropList)
        └── TaskCardComponent × n (cdkDrag)
              └── [edit click] → MatDialog → TaskFormComponent
        └── [add click] → MatDialog → TaskFormComponent
              → taskService.addTask(task)
  └── (cdkDropListDropped) → taskService.moveTask(id, newQuadrant)
```

### localStorage Data Format

```json
{
  "mtm_tasks": "[{\"id\":\"uuid\",\"title\":\"...\",\"description\":\"...\",\"dueDate\":\"2026-05-10\",\"priority\":\"high\",\"quadrant\":\"do\",\"createdAt\":\"2026-05-04T22:00:00.000Z\"}]"
}
```
