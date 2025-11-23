import { Component, OnInit, Signal, signal } from '@angular/core';
import { RouterLink, RouterModule, Router } from '@angular/router';
import { ProductApiService } from '../products/service/product-api.service';
import { Product } from '../products/model/product.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SearchService } from '../products/service/search.service';
import { AuthService } from '../login/service/auth.service';
import { CartService } from '../products/service/cart.service';

@Component({
  selector: 'app-topo-customer',
  standalone: true,
  imports: [
    RouterLink,
    RouterModule,
    FormsModule,
    CommonModule
  ],
  templateUrl: './topo-customer.component.html',
  styleUrl: './topo-customer.component.scss'
})
export class TopoCustomerComponent implements OnInit {
  products = signal<Product[]>([]);
  nome: string = '';
  showDropdown = signal(false);
  userRoles: string[] = [];
  name: string = '';
  cartItems: any;
  qtdItemsInCart: Signal<number>;
  isCartOpen: boolean = false;

  constructor(
    private productApi: ProductApiService,
    private router: Router,
    private searchService: SearchService,
    private authService: AuthService,
    private cartService: CartService
  ) {
    this.cartItems = this.cartService.cartItems;
    this.qtdItemsInCart = this.cartService.QtdItemsInCart;
  }

  ngOnInit(): void {
    const userRoles = this.authService.getNameToken();
    const partname = userRoles.split(' ');
    this.name = partname[0]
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