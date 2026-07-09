import { Component } from '@angular/core';
import { Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { CounterState } from '../../store/counter.state';
import { Increment } from '../../store/counter.action';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-counter',
  imports: [CommonModule],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  counter: Observable<number>;
  c!: number;
  constructor(private store: Store) {
    this.counter = this.store.select(CounterState.getCount);
    this.counter.subscribe((value) => (this.c = value));
  }
  increment() {
    this.store.dispatch(new Increment());
  }
}
