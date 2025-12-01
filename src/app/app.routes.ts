import { Routes } from '@angular/router';
import { HomeComponent } from '../home/home.component';
import { ProductsComponent } from '../products/products.component';
import { OrdersComponent } from '../orders/orders.component';
import { LoginComponent } from '../login/login.component';
import { authGuard } from '../core/guards/auth.guard';
import { MainlayoutComponent } from './mainlayout/mainlayout.component';
import { initialDataResolver } from '../core/resolvers/initial-data.resolver';
import { CreateaccountComponent } from '../createaccount/createaccount.component';
import { CustomerComponent } from '../customer/customer.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'createaccount', component: CreateaccountComponent },   
  {
    path: '',
    component: MainlayoutComponent, 
    canActivate: [authGuard], 
    children: [
      { 
        path: 'home', 
        component: HomeComponent,       
        resolve: { 
          initialData: initialDataResolver 
        }
      },       
      { path: 'products', component: ProductsComponent, data: { roles: ['Admin'] } },
      { path: 'orders', component: OrdersComponent, data: { roles: ['Admin', 'Customer'] } },
      { path: 'customer', component: CustomerComponent, data: { roles: ['Admin', 'Customer'] } },
      { path: '', redirectTo: '/home', pathMatch: 'full' }
    ]
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];