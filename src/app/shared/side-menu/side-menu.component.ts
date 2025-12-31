import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import { routes } from '../../app.routes';

@Component({
  selector: 'side-menu',
  standalone: true,
  imports: [RouterLink, CommonModule, RouterModule],
  templateUrl: './side-menu.component.html',
})
export class SideMenuComponent {
  public menuItems = routes
    .map((route) => route.children ?? [])
    .flat()
    .filter((route) => route && route.path)
    .filter((route) => !route.path?.includes(':'));
  //   constructor() {
  //     const dashboardRoutes = routes
  //       .map((route) => route.children ?? [])
  //       .flat()
  //       .filter((route) => route && route.path)
  //       .filter((route) => !route.path?.includes(':'));
  //     console.log(dashboardRoutes);
  //   }
}
