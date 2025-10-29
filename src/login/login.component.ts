import { Component } from '@angular/core';
import { AuthService } from './Services/auth.service';
import { Auth } from './model/auth.model';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  public auth: Auth = new Auth();

  constructor(private authService: AuthService) { }

  login() {
    this.authService.auth(this.auth).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          console.log('Login successful:', response.data);
          
        } else {
          console.error('Login failed:', response.message);
        }
      }
    })
  }

  CreateAccount() {
    throw new Error('Method not implemented.');
  }

}
