import { Component, OnInit, Signal, signal } from '@angular/core';
import { RouterLink, RouterModule, Router } from '@angular/router';
import { ProductApiService } from '../products/service/product-api.service';
import { Product } from '../products/model/product.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SearchService } from '../products/service/search.service';
import { CartService } from '../products/service/cart.service';
import { CustomerService } from '../customer/service/customer.service';
import { AuthService } from '../login/service/auth.service';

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
    private customerService: CustomerService,
    private cartService: CartService,
    private authService: AuthService
  ) {
    this.cartItems = this.cartService.cartItems;
    this.qtdItemsInCart = this.cartService.QtdItemsInCart;
  }

  ngOnInit(): void {

    this.customerService.getCustomerByEmail().subscribe({
      next: (response) => {
        const nameFromApi = response.data ?? '';
        const partname = nameFromApi.name.split(' ');
        this.name = partname[0];
      },
      error: (error) => {
        console.error('Erro ao obter nome:', error);
      }
    });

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

  SearchCustomerOrders() {
    this.router.navigate(['/orders']);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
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