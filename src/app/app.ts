import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavMenu } from './nav-menu/nav-menu';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, NavMenu, Footer],
  templateUrl: './app.html'
})
export class App {}
