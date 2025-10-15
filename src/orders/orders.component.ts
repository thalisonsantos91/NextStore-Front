import { Component, OnInit, signal } from '@angular/core';
import { Order } from '../app/models/order.model';
import { CommonModule } from '@angular/common';
import { OrderApiService } from '../app/services/order-api.service';
import { MatIconModule } from "@angular/material/icon";
import { finalize, Subject } from 'rxjs';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-orders',
  imports: [CommonModule, MatIconModule, MatPaginatorModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss'
})
export class OrdersComponent implements OnInit {
  allOrders = signal<Order[]>([]);
  loading = signal(false);
  error = signal('');
  private currentSearchTerm: string = '';
  private destroy$ = new Subject<void>();

  totalRecords = signal(0);

  pageSize = signal(10);
  pageIndex = signal(0);

  constructor(
    private orderApiService: OrderApiService
  ) { }

  ngOnInit(): void {
    this.fetchOrders("", "", "", 0, this.pageSize());
  }

  handlePageEvent(event: PageEvent) {
    this.pageSize.set(event.pageSize);
    this.pageIndex.set(event.pageIndex);

    this.fetchOrders("", "", "", this.getApiPageIndex(), this.pageSize());
  }

  fetchOrders(orderDate?: string, totalValue?: string, orderStatus?: string, pageIndex: number = 0, pageSize: number = 10): void {
    this.loading.set(true);
    this.error.set('');
    this.orderApiService
      .getOrders(orderDate, totalValue, orderStatus, pageIndex, pageSize)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success && Array.isArray(response.data)) {
            console.log(response.data);
            this.allOrders.set(response.data);
            this.totalRecords.set(response.totalRecords);
          } else {
            this.error.set('Formato de dados inválido da API.');
          }
        },
        error: () => {
          this.error.set('Erro ao carregar produtos');
        }
      });
  }

  private getApiPageIndex(): number {
    return this.pageIndex() + 1;
  }

  // getItemNames(order: Order): string {
  //   try {
  //     // Se já for array, não parseie
  //     const itemsArray = Array.isArray(order.items)
  //       ? order.items
  //       : JSON.parse(order.items);

  //     return itemsArray.map((item: any) => item.productName).join(', ');
  //   } catch (error) {
  //     console.error('Erro ao analisar os itens do pedido:', error);
  //     return 'Dados inválidos';
  //   }
  // }

}
