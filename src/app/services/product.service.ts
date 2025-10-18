import { Injectable } from '@angular/core';
import { Product } from '../Models/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [];

  async getProducts(): Promise<Product[]> {
    if (this.products.length === 0) {
      try {
        const response = await fetch('https://dummyjson.com/products');
        const productsData = await response.json();
        this.products = productsData.products;
      } catch (error) {
        console.error('Error fetching products:', error);
        this.products = [];
      }
    }
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find((product) => product.id === id);
  }
}
