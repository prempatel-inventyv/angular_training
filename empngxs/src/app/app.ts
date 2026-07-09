import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Emplist } from './components/emplist/emplist';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Emplist],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('empngxs');
}
