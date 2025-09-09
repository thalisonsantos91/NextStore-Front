import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../app/models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent {
  @Input() products: Product[] = []; 
}
