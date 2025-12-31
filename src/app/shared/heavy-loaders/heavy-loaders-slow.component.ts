import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'heavy-loaders-slow',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section [ngClass]="['w-full', 'h-150', cssClass()]">
      Heavy Loader Slow
    </section>
  `,
})
export class HeavyLoadersSlowComponent {
  cssClass = input.required();
  constructor() {
    const start = Date.now();
    while (Date.now() - start < 3000) {}
    console.log('Heavy Loader Component');
  }
}
