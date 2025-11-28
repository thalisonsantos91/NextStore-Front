import { Component } from '@angular/core';
import { MatDialogModule } from "@angular/material/dialog"; 
import { MatButtonModule } from "@angular/material/button"; 
import { MatIconModule } from "@angular/material/icon";

@Component({
  selector: 'app-order-error-dialog',
  standalone: true,
  imports: [
    MatDialogModule, 
    MatButtonModule, 
    MatIconModule],
  templateUrl: './order-error-dialog.component.html',
  styleUrl: './order-error-dialog.component.scss'
})
export class OrderErrorDialogComponent {

}
