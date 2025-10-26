import { Component, OnInit, signal } from '@angular/core';
import { Order } from '../app/models/order.model';
import { CommonModule } from '@angular/common';
import { OrderApiService } from '../app/services/order-api.service';
import { MatIconModule } from "@angular/material/icon";
import { finalize, Subject } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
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
  private currentSearchTerm: string = '';
  private destroy$ = new Subject<void>();

  totalRecords = signal(0);

  pageSize = signal(10);
  pageIndex = signal(0);

  constructor(
    private orderApiService: OrderApiService,
     private snackBar: MatSnackBar,
  ) { }

  ngOnInit(): void {
    this.fetchOrders("", "", "", 0, this.pageSize());
  }

  handlePageEvent(event: PageEvent) {
    this.pageSize.set(event.pageSize);
    this.pageIndex.set(event.pageIndex);

    this.fetchOrders("", "", "", this.getApiPageIndex(), this.pageSize());
  }

  fetchOrders(orderDate?: string, 
      totalValue?: string, 
      orderStatus?: string, 
      pageIndex: number = 0, 
      pageSize: number = 10, 
      showFeedback: boolean = false): void {
    this.loading.set(true);    
    this.orderApiService
      .getOrders(orderDate, totalValue, orderStatus, pageIndex, pageSize)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success && Array.isArray(response.data)) {
            console.log(response.data);
            this.allOrders.set(response.data);
            this.totalRecords.set(response.totalRecords);

            if (showFeedback)
              this.showSuccessFeedback('Pedidos carregados com sucesso!');

          } else {
            this.showErrorFeedback(response.mensage ?? 'Formato de dados inválido ou erro ao buscar pedidoss.');
          }
        },
        error: (error) => {          
          const apiMessage = error?.error?.message;
          this.showErrorFeedback(apiMessage ?? 'Erro ao carregar pedidos');
        }
      });
  }

  private getApiPageIndex(): number {
    return this.pageIndex() + 1;
  }

  private showSuccessFeedback(message: string): void {
    this.snackBar.open(message, 'Fechar', {
      duration: 3000,
      panelClass: ['snackbar-success'],
      horizontalPosition: 'right',
      verticalPosition: 'top'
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
