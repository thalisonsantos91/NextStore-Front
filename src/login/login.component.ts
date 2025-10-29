import { Component } from '@angular/core';
import { AuthService } from './Services/auth.service';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

constructor(private authService: AuthService) { }

login() {

  

  
}

CreateAccount() {
throw new Error('Method not implemented.');
}

}
