import { Component, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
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
export class CreateaccountComponent implements AfterViewInit {

  public customer: Customer = new Customer();
  public errorMessage: string = '';  
  passwordVisible = false;
  passwordInputType: string = 'password';

  constructor(
    private snackBar: MatSnackBar,
    private location: Location,
    private router: Router,
    private customerService: CustomerService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  async ngAfterViewInit(): Promise<void> {

    if (isPlatformBrowser(this.platformId)) {

      try {
        const { Tooltip } = await import('bootstrap');

        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));

        tooltipTriggerList.map(function (tooltipTriggerEl) {
          return new Tooltip(tooltipTriggerEl);
        });
      } catch (error) {
        console.error('Erro ao carregar dinamicamente o Bootstrap Tooltip', error);
      }
    }
  }

  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
    this.passwordInputType = this.passwordVisible ? 'text' : 'password';
  }

  createAccount() {
    this.customerService.createProduct(this.customer).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.router.navigate(['/login']);
        } else {
          this.showErrorFeedback(response.message ?? 'Erro ao criar conta. Entre em contato com o suporte.');
        }
      }, error: (error) => {
        this.errorMessage = error?.error?.messages?.join('\n') 
                            || 'Erro ao criar conta. Entre em contato com o suporte.';
        this.showErrorFeedback(this.errorMessage);
      }
    });
  }

  cancel(): void {
    this.location.back();
  }

  private showErrorFeedback(message: string): void {
    this.snackBar.open(message, 'Fechar', {
      duration: 5000,
      panelClass: ['snackbar-error'],
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }
}