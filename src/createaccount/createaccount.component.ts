import { Component } from '@angular/core';
import { FormsModule } from "@angular/forms";
import { MatSnackBar } from '@angular/material/snack-bar';
import { Customer } from '../customer/model/customer.model';  
import { Location } from '@angular/common';

@Component({
  selector: 'app-createaccount',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './createaccount.component.html',
  styleUrl: './createaccount.component.scss'
})
export class CreateaccountComponent {

  public customer: Customer = new Customer();
  public errorMessage: string = '';

  constructor(
    private snackBar: MatSnackBar,
    private location: Location
  ) { }

  createAccount(){
    
  }

  cancel(): void {
    this.location.back(); 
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

