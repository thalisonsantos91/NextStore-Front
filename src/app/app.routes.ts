import { Routes } from '@angular/router';

import { HomeComponent } from '../home/home.component';
import { ProductsComponent } from '../products/products.component';
import { OrdersComponent } from '../orders/orders.component';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'products', component: ProductsComponent},
    {path: 'orders', component: OrdersComponent},
    { path: '**', redirectTo: '' } // rota coringa (caso não encontre, redireciona para a home)
];
