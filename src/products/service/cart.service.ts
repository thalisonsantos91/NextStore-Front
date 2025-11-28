import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../model/product.model';
import { BehaviorSubject } from 'rxjs';
import { Order } from '../../orders/model/order.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItemsSignal = signal<Product[]>([]);

  readonly cartItems = this.cartItemsSignal.asReadonly();

  private _isOpen = new BehaviorSubject<boolean>(false);
  isOpen$ = this._isOpen.asObservable();

  addToCart(product: Product) {
    this.cartItemsSignal.update(items => {
      const existingItem = items.find(i => i.id === product.id);
      if (existingItem) {
        return items.map(i =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...items, { ...product, quantity: 1 }];
    });
  }

  readonly QtdItemsInCart = computed(() =>
    this.cartItemsSignal().reduce(
      (total, item) => total + (item.quantity ?? 0),
      0
    )
  );

  readonly TotalPriceItems = computed(() => {
    return this.cartItemsSignal().reduce((total, item) => {
      const priceAsNumber = parseFloat(item.price);
      const safePrice = isNaN(priceAsNumber) ? 0 : priceAsNumber;
      return total + (safePrice * item.quantity);
    }, 0);
  });

  removeFromCart(productId: string) {
    this.cartItemsSignal.update(items =>
      items.filter(item => item.id !== productId)
    );
  }

  updateQuantity(productId: string, quantity: number) {
    this.cartItemsSignal.update(items =>
      items.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  }

  open() { this._isOpen.next(true); }
  close() { this._isOpen.next(false); }
}