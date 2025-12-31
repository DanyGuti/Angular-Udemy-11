import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UsersService } from '@services/users.service';
import { TitleComponent } from '@shared/title/title.component';

@Component({
  selector: 'users-component',
  standalone: true,
  imports: [CommonModule, TitleComponent, RouterLink],
  templateUrl: './users.component.html',
})
export default class UsersComponent {
  public userSerice = inject(UsersService);
}
