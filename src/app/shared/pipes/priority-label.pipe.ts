import { Pipe, PipeTransform } from '@angular/core';

import { Priority, PRIORITY_META } from '../../core/models/task.model';

@Pipe({ name: 'priorityLabel', standalone: true })
export class PriorityLabelPipe implements PipeTransform {
  transform(value: Priority): string {
    return PRIORITY_META.find(p => p.value === value)?.label ?? value;
  }
}
