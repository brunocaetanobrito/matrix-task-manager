# Data Model: Eisenhower Matrix Task Manager

## Task Entity

```typescript
export type QuadrantId = 'do' | 'schedule' | 'delegate' | 'delete';
export type Priority    = 'high' | 'medium' | 'low';

export interface Task {
  id:          string;        // crypto.randomUUID()
  title:       string;        // required, max 120 chars
  description: string;        // optional, default ''
  dueDate:     string | null; // ISO date string 'YYYY-MM-DD' or null
  priority:    Priority;
  quadrant:    QuadrantId;
  createdAt:   string;        // ISO timestamp
}
```

## Quadrant Metadata

```typescript
export interface QuadrantMeta {
  id:          QuadrantId;
  label:       string;   // display label (Portuguese)
  description: string;   // urgency/importance description
  accentClass: string;   // Tailwind text/border color class
  bgClass:     string;   // Tailwind background tint class
  icon:        string;   // Material icon name
}

export const QUADRANT_META: Record<QuadrantId, QuadrantMeta> = {
  do: {
    id: 'do',
    label: 'Fazer',
    description: 'Urgente e Importante',
    accentClass: 'text-red-600',
    bgClass: 'bg-red-50',
    icon: 'priority_high',
  },
  schedule: {
    id: 'schedule',
    label: 'Agendar',
    description: 'Importante, Não Urgente',
    accentClass: 'text-blue-600',
    bgClass: 'bg-blue-50',
    icon: 'event',
  },
  delegate: {
    id: 'delegate',
    label: 'Delegar',
    description: 'Urgente, Não Importante',
    accentClass: 'text-yellow-500',
    bgClass: 'bg-yellow-50',
    icon: 'person_add',
  },
  delete: {
    id: 'delete',
    label: 'Eliminar',
    description: 'Não Urgente, Não Importante',
    accentClass: 'text-gray-500',
    bgClass: 'bg-gray-50',
    icon: 'delete_outline',
  },
};
```

## Priority Metadata

```typescript
export interface PriorityMeta {
  value:       Priority;
  label:       string;   // Portuguese label
  chipClass:   string;   // Tailwind chip color
}

export const PRIORITY_META: PriorityMeta[] = [
  { value: 'high',   label: 'Alta',   chipClass: 'bg-red-100 text-red-700' },
  { value: 'medium', label: 'Média',  chipClass: 'bg-yellow-100 text-yellow-700' },
  { value: 'low',    label: 'Baixa',  chipClass: 'bg-green-100 text-green-700' },
];
```

## State Shape

```typescript
// TaskService internal signal
tasks: WritableSignal<Task[]>

// Derived computed signals (one per quadrant)
doTasks:       Signal<Task[]>  // computed(() => tasks().filter(t => t.quadrant === 'do'))
scheduleTasks: Signal<Task[]>
delegateTasks: Signal<Task[]>
deleteTasks:   Signal<Task[]>
```

## Validation Rules

- `title`: required, non-empty string, max 120 characters
- `dueDate`: must be a valid ISO date string or null; no future constraint
- `priority`: must be one of `'high' | 'medium' | 'low'`
- `quadrant`: must be one of `'do' | 'schedule' | 'delegate' | 'delete'`
