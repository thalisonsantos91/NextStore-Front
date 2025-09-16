import { Component, OnInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { Product } from '../app/models/product.model';
import { ProductApiService } from '../app/services/product-api.service';
import { finalize } from 'rxjs/operators';
import { CategoryOptions } from '../app/enums/category.options';
import { CategoryLabels } from '../app/enums/category.labels';
import { Category } from '../app/enums/category.enum';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  products = signal<Product[]>([]);
  loading = signal(false);
  error = signal('');
  categoryOptions = CategoryOptions;

  constructor(private productService: ProductApiService) { }

  ngOnInit(): void {
    this.fetchProducts();
  }

  fetchProducts(): void {
    this.loading.set(true);
    this.error.set('');

    this.productService
      .getProducts()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success && Array.isArray(response.data)) {
            console.log(response.data);
            this.products.set(response.data);
            console.log(this.products().length);
          } else {
            this.error.set('Formato de dados inválido da API.');
          }
        },
        error: () => {
          this.error.set('Erro ao carregar produtos');
        }
      });
  }

  getCategoryLabel(cat: Category | number | string): string {
    const id = Number(cat) as Category;
    return CategoryLabels[id] ?? 'Desconhecido';
  }
}