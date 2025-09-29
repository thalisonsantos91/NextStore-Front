import { Component, OnInit, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouterModule } from '@angular/router';
import { ProductApiService } from '../app/services/product-api.service';
import { Product } from '../app/models/product.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-topo',
  standalone: true,
  imports: [
    RouterLink,
    RouterModule,
    FormsModule,
    CommonModule
  ],
  templateUrl: './topo.component.html',
  styleUrl: './topo.component.scss'
})
export class TopoComponent implements OnInit {
  products = signal<Product[]>([]);
  nome: string = '';
  showDropdown = signal(false);

  constructor(
    private productApi: ProductApiService,
    private router: Router
  ) { }

  ngOnInit(): void { }

  fetchProductsForName(name: string) {

    if (!name || name.length < 2) {
      this.products.set([]);
      this.showDropdown.set(false);
      return;
    }

    this.productApi.getProducts(name).subscribe({
      next: (response) => {
        this.products.set(response.data);
        this.showDropdown.set(response.data.length > 0);
      },
      error: (err) => {
        console.error('Erro ao buscar produtos:', err);
      }
    });
  }

  selectProduct(productName: string) {
    this.nome = productName; // exemplo: preencher o input com o nome
    this.showDropdown.set(false); // fecha o dropdown

    this.router.navigate(['/products'], {
      state: { search: this.nome }
    }).then(() => {
      window.scrollTo(0, 0);
    });
  }
}
