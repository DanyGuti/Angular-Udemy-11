import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'title-component',
  standalone: true,
  imports: [CommonModule],
  template: ` <h1 class="text-3xl mb-5">
    {{ titleInput() }} - {{ withShadow() }}
  </h1>`,
})
export class TitleComponent {
  titleInput = input.required();
  withShadow = input.required();
}
