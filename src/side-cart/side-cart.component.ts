import { Component, OnInit, OnDestroy, Signal, signal } from '@angular/core';
import { CartService } from '../products/service/cart.service';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Product } from '../products/model/product.model';
import { Order } from '../orders/model/order.model';
import { Items } from '../orders/model/items.model';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Customer } from '../customer/model/customer.model';
import { OrderApiService } from '../orders/service/order-api.service';
import { CustomerService } from '../customer/service/customer.service';

@Component({
  selector: 'app-side-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './side-cart.component.html',
  styleUrl: './side-cart.component.scss'
})
export class SideCartComponent implements OnInit {
  isOpen = false;
  private subscription?: Subscription;
  cartItems: any;
  totalPriceItems: Signal<number>;
  public email: string = '';
  public customer!: Customer;

  constructor(
    private cartService: CartService,
    private orderService: OrderApiService,       
    private customerService: CustomerService,
    private snackBar: MatSnackBar
  ) {
    this.cartItems = this.cartService.cartItems;
    this.totalPriceItems = this.cartService.TotalPriceItems;
  }

  ngOnInit() {
    this.subscription = this.cartService.isOpen$.subscribe(open => this.isOpen = open);
  }

  increaseQty(item: any) {
    item.quantity++;
    this.cartService.updateQuantity(item.id, item.quantity);
  }

  decreaseQty(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
      this.cartService.updateQuantity(item.id, item.quantity);
    } else {
      this.removeItem(item);
    }
  }

  removeItem(item: Product) {
    this.cartService.removeFromCart(item.id);
  }

  close() {
    setTimeout(() => {
      this.cartService.close();
    }, 1000);
  }

  FinalizeOrder(cartItems: Product[]) {

    this.customerService.getCustomerByEmail().subscribe({
      next: (response) => {

        this.customer = response.data;

        const newItems: Items[] = cartItems.map(item => ({
          productId: item.id,
          productName: item.name,
          quantity: item.quantity,
          unitPrice: item.price,
          imageUrl: item.image
        }));

        const newOrder: Order = {
          id: '',
          orderDate: new Date().toISOString(),
          customer: this.customer,
          items: newItems,
          totalValue: this.totalPriceItems().toString(),
          orderStatus: "Criado"
        };

        console.log(newOrder);
        this.orderService.createOrder(newOrder);
      },
      error: (error) => {
        this.showErrorFeedback(`Falha ao carregar o cliente ${this.customer.name}`);
      }
    });
  }

  private showErrorFeedback(message: string): void {
    this.snackBar.open(message, 'Fechar', {
      duration: 3000,
      panelClass: ['snackbar-error'],
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }
}
