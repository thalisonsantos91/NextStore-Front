import { Component } from '@angular/core';
import { AuthService } from './service/auth.service';
import {  Router } from '@angular/router';
import { Auth } from './model/auth.model';
import { FormsModule } from "@angular/forms";
import { MatSnackBar } from '@angular/material/snack-bar';
import { error } from 'console';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  public auth: Auth = new Auth();
  public errorMessage: string = '';
  

  constructor(
    private authService: AuthService,
    private snackBar: MatSnackBar,
    private router: Router,
  ) { }

  login() {
    this.authService.auth(this.auth).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          const { accessToken, refreshToken, expiresAt } = response.data;

          localStorage.setItem('access_token', accessToken);
          localStorage.setItem('refresh_token', refreshToken);
          localStorage.setItem('expires_at', expiresAt);

          this.router.navigate(['/home']);

        } else {
          this.showErrorFeedback(response.message ?? 'Erro ao efetuar login. Entre em contato com o suporte.');
        }
      }, error: (error) => {
        this.errorMessage = error?.error?.message;
        this.showErrorFeedback(this.errorMessage ?? 'Erro ao efetuar login. Entre em contato com o suporte.');
      }
    });
  }

  CreateAccount() {
    throw new Error('Method not implemented.');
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
