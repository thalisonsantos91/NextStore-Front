import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../app/models/product.model';
import { ProductApiService } from '../app/services/product-api.service';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})

export class HomeComponent implements OnInit {
  products = signal<Product[]>([]);
  loading = signal(false);
  error = signal('');

  constructor(private productService: ProductApiService) { }

  ngOnInit(): void {
    this.fetchProducts();
  }

  //trocar esse por um metodo que pegue apenas os produtos em destaque
  
  fetchProducts(): void {
    this.loading.set(true);
    this.error.set('');

    this.productService
      .getProducts()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success && Array.isArray(response.data)) {
            this.products.set(response.data); 
          } else {
            this.error.set('Formato de dados inválido da API.');
          }
        },
        error: () => {
          this.error.set('Erro ao carregar produtos');
        }
      });
  }
}

