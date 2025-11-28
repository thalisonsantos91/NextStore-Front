import { Component } from '@angular/core';
import { MatDialogModule } from "@angular/material/dialog"; 
import { MatButtonModule } from "@angular/material/button"; 
import { MatIconModule } from "@angular/material/icon";

@Component({
  selector: 'app-register-customer-dialog',
  standalone: true,
  imports: [
    MatDialogModule, 
    MatButtonModule, 
    MatIconModule],
  templateUrl: './register-customer-dialog.component.html',
  styleUrl: './register-customer-dialog.component.scss'
})
export class RegisterCustomerDialogComponent {

}
