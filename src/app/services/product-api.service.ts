import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model'; 

@Injectable({
  providedIn: 'root'
})
export class ProductApiService {
  private readonly apiUrl = 'http://localhost:8085/api/product'; 

  constructor(private http: HttpClient) { }

   /**
   * Busca um produto pelo ID.
   * @param id O ID do produto.
   * @returns Um Observable com um único produto.
   */
   public getProduct(id: string): Observable<Product> {
    const url = `${this.apiUrl}/GetProduct/${id}`;
    return this.http.get<Product>(url);
  }

   /**
   * Busca todos os produtos.
   * @returns Um Observable com todos os usuários.
   */
  public getProducts(): Observable<Product[]> {
    const url = `${this.apiUrl}/GetProducts`;
    return this.http.get<Product[]>(url);
  }
  
}
