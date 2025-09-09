import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../app/models/product.model';
import { ProductApiService } from '../app/services/product-api.service';
import { ProductsComponent } from '../products/products.component';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ProductsComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  produtos = signal<Product[]>([]);
  loading = signal(false);
  error = signal('');

  constructor(private productService: ProductApiService) { }

  ngOnInit(): void {
    this.fetchProducts();
  }

  fetchProducts(): void {
    this.loading.set(true);
    this.error.set('');
    this.productService.getProducts().pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (response) => {
        if (response && response.success && Array.isArray(response.data)) {
          this.produtos.set(response.data);
        } else {
          this.error.set('Formato de dados inválido da API.');
        }
      },
      error: (err) => {
        this.error.set('Erro ao carregar produtos');
      }
    });
  }
}
