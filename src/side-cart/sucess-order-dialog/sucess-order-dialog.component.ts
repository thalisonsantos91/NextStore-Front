import { Component } from '@angular/core';
import { MatDialogModule } from "@angular/material/dialog"; 
import { MatButtonModule } from "@angular/material/button"; 
import { MatIconModule } from "@angular/material/icon";

@Component({
  selector: 'app-sucess-order-dialog',
  standalone: true,
  imports: [
    MatDialogModule, 
    MatButtonModule, 
    MatIconModule],
  templateUrl: './sucess-order-dialog.component.html',
  styleUrl: './sucess-order-dialog.component.scss'
})
export class SucessOrderDialogComponent {

}
