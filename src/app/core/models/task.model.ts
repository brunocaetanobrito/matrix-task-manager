export type QuadrantId = 'do' | 'schedule' | 'delegate' | 'delete';
export type Priority = 'high' | 'medium' | 'low';

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string | null;
  priority: Priority;
  quadrant: QuadrantId;
  createdAt: string;
}

export interface QuadrantMeta {
  id: QuadrantId;
  label: string;
  description: string;
  accentClass: string;
  bgClass: string;
  borderClass: string;
  icon: string;
}

export const QUADRANT_META: Record<QuadrantId, QuadrantMeta> = {
  do: {
    id: 'do',
    label: 'Fazer',
    description: 'Urgente e Importante',
    accentClass: 'text-red-600',
    bgClass: 'bg-red-50',
    borderClass: 'border-red-200',
    icon: 'priority_high',
  },
  schedule: {
    id: 'schedule',
    label: 'Agendar',
    description: 'Importante, Não Urgente',
    accentClass: 'text-blue-600',
    bgClass: 'bg-blue-50',
    borderClass: 'border-blue-200',
    icon: 'event',
  },
  delegate: {
    id: 'delegate',
    label: 'Delegar',
    description: 'Urgente, Não Importante',
    accentClass: 'text-amber-600',
    bgClass: 'bg-amber-50',
    borderClass: 'border-amber-200',
    icon: 'person_add',
  },
  delete: {
    id: 'delete',
    label: 'Eliminar',
    description: 'Não Urgente, Não Importante',
    accentClass: 'text-gray-500',
    bgClass: 'bg-gray-50',
    borderClass: 'border-gray-200',
    icon: 'delete_outline',
  },
};

export interface PriorityMeta {
  value: Priority;
  label: string;
  chipClass: string;
}

export const PRIORITY_META: PriorityMeta[] = [
  { value: 'high', label: 'Alta', chipClass: 'bg-red-100 text-red-700' },
  { value: 'medium', label: 'Média', chipClass: 'bg-yellow-100 text-yellow-700' },
  { value: 'low', label: 'Baixa', chipClass: 'bg-green-100 text-green-700' },
];
