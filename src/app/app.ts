import { Component } from '@angular/core';

import { MatrixComponent } from './features/matrix/matrix.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MatrixComponent],
  template: '<app-matrix />',
})
export class App {}
