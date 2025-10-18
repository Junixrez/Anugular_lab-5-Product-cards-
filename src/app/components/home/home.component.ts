import { Component } from '@angular/core';
import { ProductsList } from '../../Product/products-list/products-list';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ProductsList],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {}
