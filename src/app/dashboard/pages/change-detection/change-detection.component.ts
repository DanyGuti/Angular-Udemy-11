import { CommonModule, JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TitleComponent } from '@shared//title/title.component';

@Component({
  selector: 'change-detection',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TitleComponent, JsonPipe],
  template: `
    <title-component titleInput="Change Detection" withShadow />
    <pre>{{ frameworkAsSignal | json }}</pre>
    <pre>{{ frameworkAsProperty | json }}</pre>
  `,
})
export default class ChangeDetectionComponent {
  public frameworkAsSignal = signal({
    name: 'Angular',
    releaseDate: 2016,
  });
  public frameworkAsProperty = {
    name: 'Angular',
    releaseDate: 2016,
  };
  constructor() {
    setTimeout(() => {
      this.frameworkAsProperty.name = 'React';

      this.frameworkAsSignal.update((val) => ({
        ...val,
        name: 'React',
      }));
    }, 3000);
  }
}
