import { Component, OnInit, signal } from '@angular/core';
import { RouterLink, RouterModule, Router } from '@angular/router';
import { ProductApiService } from '../products/service/product-api.service';
import { Product } from '../products/model/product.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SearchService } from '../products/service/search.service';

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
    private router: Router,
    private searchService: SearchService
  ) { }

  ngOnInit(): void { }

  // Esta função agora tem duas responsabilidades:
  // 1. Buscar produtos para o dropdown (lógica local do topo)
  // 2. Notificar outros componentes sobre o novo termo de busca (lógica global)
  onSearchChange(name: string) {
    // Atualiza o serviço para que outros componentes recebam o termo
    this.searchService.updateSearchTerm(name);

    // Lógica para o dropdown do próprio TopoComponent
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
        console.error('Erro ao buscar produtos para dropdown:', err);
      }
    });
  }

  selectProduct(productName: string) {
    this.nome = productName;
    this.showDropdown.set(false);

    // Notifica o serviço com o termo final selecionado
    this.searchService.updateSearchTerm(this.nome);
    
    // Navega para a página de produtos
    // A passagem de estado aqui se torna opcional, pois o ProductsComponent
    // já estará ouvindo o SearchService.
    this.router.navigate(['/products']);
  }
}