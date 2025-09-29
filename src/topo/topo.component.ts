import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouterModule } from '@angular/router';
import { ProductApiService } from '../app/services/product-api.service';

@Component({
  selector: 'app-topo',
  imports: [RouterLink, RouterModule],
  templateUrl: './topo.component.html',
  styleUrl: './topo.component.scss'
})
export class TopoComponent {

buscarProdutos() {

  
}
}
