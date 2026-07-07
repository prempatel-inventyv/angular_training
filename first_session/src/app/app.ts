import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Emplyee } from './components/emplyee/emplyee';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Emplyee],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('first_session');
  value = 0;
  str: string = 'Prem';
  constructor() {
    console.log(this.str);
    console.log(this.value);
    this.test();
  }

  test() {
    if (typeof this.str === 'string') {
      let upperStr = this.str.toUpperCase();
      console.log('Str is String : ', upperStr);
    }
  }
}

// hooks (lifecycle)
