import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  products = [
    {
      id: 1,
      name: 'Pen',
      price: 5,
    },
    {
      id: 2,
      name: 'Book',
      price: 20,
    },
    {
      id: 3,
      name: 'Phone',
      price: 100,
    },
  ];

  addToCart() {}
}
