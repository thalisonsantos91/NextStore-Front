import { Component, Inject, OnInit } from '@angular/core';
import { MatButtonModule } from "@angular/material/button";
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from "@angular/material/icon";
import { DialogModule } from "@angular/cdk/dialog";
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Order } from '../orders/model/order.model';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-delete-order-dialog',
  imports: [
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatFormFieldModule,
    DialogModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule
  ],
  templateUrl: './delete-order-dialog.component.html',
  styleUrl: './delete-order-dialog.component.scss'
})
export class DeleteOrderDialogComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { order: Order },
    private dialogRef: MatDialogRef<DeleteOrderDialogComponent>
  ) { }

  deleteOrder(orderId: string) {
    console.log('Deleting order with ID:', orderId);
    this.dialogRef.close(orderId);
  }
}
