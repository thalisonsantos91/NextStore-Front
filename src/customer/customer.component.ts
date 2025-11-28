import { Component } from '@angular/core';
import { CustomerService } from './service/customer.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-customer',
  imports: [],
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.scss'
})
export class CustomerComponent {
  public errorMessage: string = '';

  constructor(
    private customerService: CustomerService,
    private snackBar: MatSnackBar,
  ) { }
}
