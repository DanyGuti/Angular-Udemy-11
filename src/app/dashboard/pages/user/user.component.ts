import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { UsersService } from '@services/users.service';
import { TitleComponent } from '@shared/title/title.component';
import { switchMap } from 'rxjs';

@Component({
  selector: 'user-component',
  standalone: true,
  imports: [CommonModule, TitleComponent],
  template: `
    <title-component [titleInput]="titleLabel()" withShadow />
    @if (user()) {s
    <section>
      <img [srcset]="user()!.avatar" [alt]="user()!.first_name" class="" />
      <div>
        <h3>{{ user()?.first_name }} {{ user()?.last_name }}</h3>
        <p>{{ user()?.email }}</p>
      </div>
    </section>

    } @else {
    <p>Cargando información</p>
    }
  `,
})
export default class UserComponent {
  private route = inject(ActivatedRoute);
  private usersService = inject(UsersService);

  public user = toSignal(
    this.route.params.pipe(
      switchMap(({ id }) => this.usersService.getUserById(id))
    )
  );
  public titleLabel = computed(() => {
    if (this.user()) {
      return `Información del usuario ${this.user()?.first_name} ${
        this.user()?.last_name
      }`;
    }
    return 'Información del usuario';
  });

  //   constructor() {
  //     console.log(
  //       this.route.params.subscribe((params) => {
  //         console.log(params);
  //       })
  //     );
  //   }
}
