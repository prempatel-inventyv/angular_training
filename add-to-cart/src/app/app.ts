import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Product } from './components/product/product';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Product, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('add-to-cart');
}
