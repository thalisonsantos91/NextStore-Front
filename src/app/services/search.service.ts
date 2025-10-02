import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchService {

  // 1. BehaviorSubject privado para armazenar o termo de busca.
  //    Começa com uma string vazia.
  private searchTermSubject = new BehaviorSubject<string>('');

  // 2. Observable público que os componentes podem assinar (subscribe).
  //    Isso encapsula o Subject, impedindo que componentes externos chamem .next() nele.
  public searchTerm$: Observable<string> = this.searchTermSubject.asObservable();

  constructor() { }

  /**
   * Método público para que outros componentes possam atualizar o termo de busca.
   * @param term O novo termo de busca.
   */
  public updateSearchTerm(term: string): void {
    this.searchTermSubject.next(term);
  }
}