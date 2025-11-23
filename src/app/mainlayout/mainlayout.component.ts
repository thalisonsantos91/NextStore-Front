import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopoComponent } from '../../topo/topo.component';
import { TopoCustomerComponent } from '../../topo-customer/topo-customer.component';
import { AuthService } from '../../login/service/auth.service';
import { SideCartComponent } from '../../side-cart/side-cart.component';

@Component({
  selector: 'app-mainlayout',
  standalone: true,
  imports: [
    RouterOutlet,
    TopoComponent,
    TopoCustomerComponent,
    SideCartComponent
],
  templateUrl: './mainlayout.component.html',
  styleUrls: ['./mainlayout.component.scss']
})
export class MainlayoutComponent implements OnInit {
  public isAdmin: boolean = false;
  public isCustomer: boolean = false;

  constructor(private authService: AuthService){}

  ngOnInit(): void {
    const userRoles = this.authService.getUserRoles();
    
    this.isAdmin = userRoles.includes('Admin');
    this.isCustomer = userRoles.includes('Customer');
  }
}