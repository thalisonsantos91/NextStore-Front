import { Component, Signal, signal } from '@angular/core';
import { RouterLink, RouterModule, Router } from '@angular/router';
import { ProductApiService } from '../products/service/product-api.service';
import { Product } from '../products/model/product.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SearchService } from '../products/service/search.service';
import { CartService } from '../products/service/cart.service';

@Component({
  selector: 'app-topo',
  standalone: true,
  imports: [
    RouterLink,
    RouterModule,
    FormsModule,
    CommonModule
  ],
  templateUrl: './topo.component.html',
  styleUrl: './topo.component.scss'
})
export class TopoComponent {
  products = signal<Product[]>([]);
  nome: string = '';
  cartItems: any;
  qtdItemsInCart: Signal<number>;
  showDropdown = signal(false);
  userRoles: string[] = [];

  constructor(
    private productApi: ProductApiService,
    private router: Router,
    private searchService: SearchService,
    private cartService: CartService
  ) {
    this.cartItems = this.cartService.cartItems;
    this.qtdItemsInCart = this.cartService.QtdItemsInCart;
  }

  onSearchChange(name: string) {
    this.searchService.updateSearchTerm(name);   
     
    if (!name || name.length < 2) {
      this.products.set([]);
      this.showDropdown.set(false);
      return;
    }

    this.productApi.getProducts(name).subscribe({
      next: (response) => {
        this.products.set(response.data);
        this.showDropdown.set(response.data.length > 0);
      },
      error: (err) => {
        console.error('Erro ao buscar produtos para dropdown:', err);
      }
    });
  }

  selectProduct(productName: string) {
    this.nome = productName;
    this.showDropdown.set(false);
    this.searchService.updateSearchTerm(this.nome);
    this.router.navigate(['/products']);
  }

  openCart() {
    this.cartService.open();
  }
}