import { Component, OnInit, signal } from '@angular/core';
import { Order } from '../app/models/order.model';
import { CommonModule } from '@angular/common';
import { OrderApiService } from '../app/services/order-api.service';
import { MatIconModule } from "@angular/material/icon";

@Component({
  selector: 'app-orders',
  imports: [CommonModule, MatIconModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss'
})
export class OrdersComponent implements OnInit {
  orders = signal<Order[]>([]);

  constructor(
    private orderApiService: OrderApiService
  ) { }

  ngOnInit(): void {    
  }
}
