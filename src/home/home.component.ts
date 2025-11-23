import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../products/model/product.model';
import { ProductApiService } from '../products/service/product-api.service';
import { finalize } from 'rxjs/operators';
import { Router } from '@angular/router';
import { CartService } from '../products/service/cart.service';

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

  constructor(
    private productService: ProductApiService,
    private router: Router,
    private cartService: CartService
  ) { }

  ngOnInit(): void {
    this.searchFeaturedProducts();
  }

  searchFeaturedProducts(): void {
    this.loading.set(true);
    this.error.set('');

    this.productService
      .SearchByHighlights()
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

  navigateToProducts(): void {
    this.router.navigate(['/products']).then(() => {
      window.scrollTo(0, 0); 
    });
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}

