import { Routes } from '@angular/router';
import { HomeComponent } from '../home/home.component';
import { ProductsComponent } from '../products/products.component';
import { OrdersComponent } from '../orders/orders.component';
import { LoginComponent } from '../login/login.component';
import { authGuard } from '../core/guards/auth.guard';
import { MainlayoutComponent } from './mainlayout/mainlayout.component';

export const routes: Routes = [
  // Rota de Login (sem layout)
  { path: 'login', component: LoginComponent },
  
  {
    path: '',
    component: MainlayoutComponent, 
    canActivate: [authGuard],
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'products', component: ProductsComponent },
      { path: 'orders', component: OrdersComponent },
      { path: '', redirectTo: '/home', pathMatch: 'full' }
    ]
  },

  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];