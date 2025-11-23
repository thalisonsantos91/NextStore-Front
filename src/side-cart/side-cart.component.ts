import { Component, OnInit, OnDestroy, Signal } from '@angular/core';
import { CartService } from '../products/service/cart.service';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { Product } from '../products/model/product.model';

@Component({
  selector: 'app-side-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './side-cart.component.html',
  styleUrl: './side-cart.component.scss'
})
export class SideCartComponent implements OnInit, OnDestroy {
  isOpen = false;
  private subscription?: Subscription;
  cartItems: any;
  totalPriceItems: Signal<number>;

  constructor(private cartService: CartService) {
    this.cartItems = this.cartService.cartItems;
    this.totalPriceItems = this.cartService.TotalPriceItems;
   }

  ngOnInit() {
    this.subscription = this.cartService.isOpen$.subscribe(open => this.isOpen = open);
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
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
    this.cartService.close();
  }
}
