import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Order } from './model/order.model';
import { CommonModule } from '@angular/common';
import { OrderApiService } from './service/order-api.service';
import { MatIconModule } from "@angular/material/icon";
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { finalize } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { DeleteOrderDialogComponent } from './delete-order-dialog/delete-order-dialog.component';
import { VieworderDialogComponent } from './vieworder/view-order-dialog.component';
import { CustomerService } from '../customer/service/customer.service';
import { Customer } from '../customer/model/customer.model';

@Component({
  selector: 'app-orders',
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    MatDialogModule,
    MatPaginatorModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss'
})
export class OrdersComponent implements OnInit {

  public selectedOrder: string = '0';
  allOrders = signal<Order[]>([]);
  loading = signal(false);
  totalRecords = signal(0);
  pageSize = signal(10);
  pageIndex = signal(0);
  public errorMessage: string = '';
  public customerLogin: Customer = new Customer;

  constructor(
    private orderService: OrderApiService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private customerService: CustomerService
  ) { }

  ngOnInit(): void {
    this.fetchOrders("", "", "", 0, this.pageSize());
    this.getCustomer();
  }

  handlePageEvent(event: PageEvent) {
    this.pageSize.set(event.pageSize);
    this.pageIndex.set(event.pageIndex);

    this.fetchOrders("", "", "", this.getApiPageIndex(), this.pageSize());
  }

  onOrderChange() {
    this.orderService.SearchOrdered(this.selectedOrder).subscribe({
      next: (response) => {
        if (response.success && Array.isArray(response.data)) {
          this.allOrders.set(response.data);
          this.totalRecords.set(response.totalRecords);
        } else {
          this.showErrorFeedback(response.mensage);
        }
      },
      error: (error) => {
        this.errorMessage = error?.error?.message;
        this.showErrorFeedback(this.errorMessage ?? 'Erro ao carregar pedidos');
      }
    });
  }

  getCustomer() {
    this.customerService.getCustomerByEmail().subscribe({
      next: (response) => {
        this.customerLogin = response.data ?? '';
        console.log('Usuário Logado é:', this.customerLogin.name);
      },
      error: (error) => {
        console.error('Erro ao obter nome:', error);
      }
    });
  }

  fetchOrders(orderDate?: string,
    totalValue?: string,
    orderStatus?: string,
    pageIndex: number = 0,
    pageSize: number = 10,
    showFeedback: boolean = true): void {
    this.loading.set(true);
    this.orderService
      .getOrders(orderDate, totalValue, orderStatus, pageIndex, pageSize)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success && Array.isArray(response.data)) {

            const orders = response.data;
            const isAdmin = this.customerLogin.role === 1;

            if (isAdmin) {
              this.allOrders.set(orders);
            } else {              
              const myOrders = orders.filter(x => x.customer.email === this.customerLogin.email);
              this.allOrders.set(myOrders);
            }

            this.totalRecords.set(response.totalRecords);

            if (showFeedback)
              this.showSuccessFeedback('Pedidos carregados com sucesso!');

          } else {
            this.showErrorFeedback(response.mensage ?? 'Formato de dados inválido ou erro ao buscar pedidoss.');
          }
        },
        error: (error) => {
          this.errorMessage = error?.error?.message;
          this.showErrorFeedback(this.errorMessage ?? 'Erro ao carregar pedidos');
        }
      });
  }

  private getApiPageIndex(): number {
    return this.pageIndex() + 1;
  }

  deleteOrder(orderId: string): void {
    console.log(orderId)
    const dialogRef = this.dialog.open(DeleteOrderDialogComponent, {
      panelClass: 'custom-dialog-container',
      width: '580px',
      maxWidth: '95vw',
      height: '190px',
      maxHeight: '90vh',
      data: {
        order: {
          id: orderId,
        }
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.orderService.deleteOrder(orderId).subscribe({
          next: (response) => {
            this.showSuccessFeedback(response.message ?? 'Pedido excluído com sucesso!');
            this.fetchOrders("", "", "", this.getApiPageIndex(), this.pageSize(), false);
          },
          error: (error) => {
            this.errorMessage = error?.error?.message;
            this.showErrorFeedback(this.errorMessage ?? 'Falha ao excluir o pedido. Tente novamente.');
          }
        });
      }
    });
  }

  viewOrderDetails(order: Order) {
    const dialogRef = this.dialog.open(VieworderDialogComponent, {
      panelClass: 'custom-dialog-container',
      width: '850px',
      maxWidth: '95vw',
      height: '455px',
      maxHeight: '90vh',
      data: {
        order: order
      }
    });
  }

  addOrder(order: Order): void {
    this.orderService.createOrder(order).subscribe({
      next: (response) => {
        this.showSuccessFeedback(response.message ?? 'Pedido feito com sucesso!');
      },
      error: (error) => {
        this.errorMessage = error?.error?.message;
        this.showErrorFeedback(this.errorMessage ?? 'Falha ao finalizar o pedido.');
      }
    });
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
