import { Component } from '@angular/core';
import { FormsModule } from "@angular/forms";
import { MatSnackBar } from '@angular/material/snack-bar';
import { Customer } from '../customer/model/customer.model';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { CustomerService } from '../customer/service/customer.service';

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
  // Controla se a senha está visível
  passwordVisible = false;

  // Controla o atributo [type] do input
  passwordInputType: string = 'password';

  // Função chamada pelo botão do "olho"
  togglePasswordVisibility(): void {
    // Inverte o estado de visibilidade
    this.passwordVisible = !this.passwordVisible;

    // Muda o tipo do input de acordo com o estado
    this.passwordInputType = this.passwordVisible ? 'text' : 'password';
  }

  constructor(
    private snackBar: MatSnackBar,
    private location: Location,
    private router: Router,
    private customerService: CustomerService
  ) { }



  createAccount() {

    this.customerService.createProduct(this.customer).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.router.navigate(['/login']);
        } else {
          this.showErrorFeedback(response.message ?? 'Erro ao criar conta. Entre em contato com o suporte.');
        }
      }, error: (error) => {
        this.errorMessage = error?.error?.message;
        this.showErrorFeedback(this.errorMessage ?? 'Erro ao criar conta. Entre em contato com o suporte.');
      }
    });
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

