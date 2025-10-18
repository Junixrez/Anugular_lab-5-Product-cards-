import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../Models/product';

@Component({
  selector: 'ProductCard',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input() product!: Product;

  constructor(private router: Router) {}

  getFilledStars(rating: number): number[] {
    return Array(Math.floor(rating))
      .fill(0)
      .map((_, index) => index);
  }

  getEmptyStars(rating: number): number[] {
    return Array(5 - Math.floor(rating))
      .fill(0)
      .map((_, index) => index);
  }

  viewDetails() {
    this.router.navigate(['/product', this.product.id]);
  }
}
