import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { LayoutModule } from './layout/layout-module';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LayoutModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('cursos');
}
