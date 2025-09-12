import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';

// Boa prática: Definir uma interface para a estrutura do seu objeto.
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'Ativo' | 'Inativo';
}

@Component({
  selector: 'app-products', 
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit { 

  // Dados de exemplo. No futuro, isso virá de uma chamada de API.
  products: Product[] = [];

  constructor() { }

  ngOnInit(): void {
    // Simula o carregamento de dados de uma API
    this.fetchProducts();
  }

  fetchProducts(): void {
    // AQUI você chamaria seu serviço para buscar os produtos.
    // Por enquanto, vamos usar dados mockados.
    this.products = [
      { id: 1, name: 'Notebook Gamer Pro', category: 'Eletrônicos', price: 7499.90, stock: 15, status: 'Ativo' },
      { id: 2, name: 'Mouse Sem Fio Ergonômico', category: 'Acessórios', price: 199.00, stock: 120, status: 'Ativo' },
      { id: 3, name: 'Teclado Mecânico RGB', category: 'Acessórios', price: 450.50, stock: 75, status: 'Ativo' },
      { id: 4, name: 'Monitor Ultrawide 34"', category: 'Eletrônicos', price: 2899.00, stock: 0, status: 'Inativo' },
      { id: 5, name: 'Cadeira Gamer Confort', category: 'Móveis', price: 1250.00, stock: 32, status: 'Ativo' }      
    ];
  }

  addProduct(): void {
    console.log('Lógica para adicionar um novo produto (abrir modal/navegar para formulário)');
    // Exemplo: this.router.navigate(['/products/new']);
  }

  editProduct(product: Product): void {
    console.log('Editando produto:', product);
    // Exemplo: this.router.navigate(['/products/edit', product.id]);
  }

  deleteProduct(productId: number): void {
    // Boa prática: Sempre peça confirmação antes de deletar!
    if (confirm('Tem certeza que deseja excluir este produto?')) {
      console.log('Excluindo produto com ID:', productId);
      // Lógica para chamar a API e remover o produto da lista
      this.products = this.products.filter(p => p.id !== productId);
    }
  }
}