import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

import { Product } from '../app/models/product.model';
import { ProductApiService } from '../app/services/product-api.service';
import { finalize, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { CategoryOptions } from '../app/enums/category.options';
import { CategoryLabels } from '../app/enums/category.labels';
import { Category } from '../app/enums/category.enum';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { EditProductDialogComponent } from '../edit-product-dialog/edit-product-dialog.component';
import { RegisterProductDialogComponent } from '../register-product-dialog/register-product-dialog.component';
import { DeleteProductDialogComponent } from '../delete-product-dialog/delete-product-dialog.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { SearchService } from '../app/services/search.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    CurrencyPipe,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSlideToggleModule,
    MatPaginatorModule
  ],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit, OnDestroy {
  public selectedProduct: string = '0';
  allProducts = signal<Product[]>([]);
  loading = signal(false);
  categoryOptions = CategoryOptions;
  private currentSearchTerm: string = '';
  private destroy$ = new Subject<void>();
  public errorMessage: string = '';

  totalRecords = signal(0);

  pageSize = signal(10);
  pageIndex = signal(0);

  constructor(
    private productService: ProductApiService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private searchService: SearchService
  ) { }

  ngOnInit(): void {
    this.searchService.searchTerm$
      .pipe(
        debounceTime(300), // Evita buscas a cada tecla, esperando 300ms
        distinctUntilChanged(), // Só emite se o valor realmente mudar
        takeUntil(this.destroy$) // Garante o unsubscribe quando o componente for destruído
      )
      .subscribe(term => {
        this.currentSearchTerm = term;
        this.pageIndex.set(0);
        this.fetchProducts(term, 0, this.pageSize());
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  handlePageEvent(event: PageEvent) {
    this.pageSize.set(event.pageSize);
    this.pageIndex.set(event.pageIndex);

    this.fetchProducts(this.currentSearchTerm, this.getApiPageIndex(), this.pageSize());
  }

  onProductChange() {
    this.productService.SearchOrderedQuery(this.selectedProduct).subscribe({
      next: (response) => {
        if (response.success && Array.isArray(response.data)) {
          this.allProducts.set(response.data);
          this.totalRecords.set(response.totalRecords);
        } else {
          this.showErrorFeedback(response.mensage);
        }
      },
      error: () => {
        this.showErrorFeedback('Erro ao carregar produtos');
      }
    });
  }

  fetchProducts(name?: string, pageIndex: number = 0, pageSize: number = 10, showFeedback: boolean = true): void {
    this.loading.set(true);
    this.productService
      .getProducts(name, undefined, pageIndex, pageSize)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success && Array.isArray(response.data)) {
            this.allProducts.set(response.data);
            this.totalRecords.set(response.totalRecords);

            if (showFeedback)
              this.showSuccessFeedback(response.mensage ?? 'Produtos carregados com sucesso!');

          } else {
            this.showErrorFeedback(response.mensage ?? 'Formato de dados inválido ou erro ao buscar produtos.');
          }
        },
        error: (error) => {
          this.errorMessage  = error?.error?.message;
          this.showErrorFeedback(this.errorMessage ?? 'Erro ao carregar produtos');
        }
      });
  }



  getCategoryLabel(cat: Category | number | string): string {
    const id = Number(cat) as Category;
    return CategoryLabels[id] ?? 'Desconhecido';
  }

  editProduct(productToEdit: Product): void {
    const dialogRef = this.dialog.open(EditProductDialogComponent, {
      panelClass: 'custom-dialog-container',
      width: '850px',
      maxWidth: '95vw',
      height: '455px',
      maxHeight: '90vh',
      data: { product: { ...productToEdit } }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const updatedProduct: Product = result;
        this.productService.updateProduct(updatedProduct).subscribe({
          next: (response) => {
            this.showSuccessFeedback(response.message);
            this.fetchProducts(this.currentSearchTerm, this.getApiPageIndex(), this.pageSize(), false);
          },
          error: (error) => {
            this.errorMessage  = error?.error?.message;
            this.showErrorFeedback(this.errorMessage  ?? 'Falha ao atualizar o produto. Tente novamente.');
          }
        });
      }
    });
  }

  addProduct(): void {
    const dialogRef = this.dialog.open(RegisterProductDialogComponent, {
      panelClass: 'custom-dialog-container',
      width: '850px',
      maxWidth: '95vw',
      height: '455px',
      maxHeight: '90vh',
      data: {
        product: {
          id: 0,
          name: '',
          price: 0,
          category: Category.Selecione,
          stock: 0,
          image: '',
          status: true,
          isFeatured: false
        }
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const registredProduct: Product = result;
        this.productService.createProduct(registredProduct).subscribe({
          next: (response) => {
            this.showSuccessFeedback(response.message ?? 'Produto cadastrado com sucesso!');
            this.fetchProducts(this.currentSearchTerm, 1, this.pageSize(), false);
          },
          error: (error) => {
            this.errorMessage  = error?.error?.message;
            this.showErrorFeedback(this.errorMessage  ?? 'Falha ao cadastrar o produto. Tente novamente.');
          }
        });
      }
    });
  }

  deleteProduct(productId: string, productName: string): void {
    const dialogRef = this.dialog.open(DeleteProductDialogComponent, {
      panelClass: 'custom-dialog-container',
      width: '580px',
      maxWidth: '95vw',
      height: '200px',
      maxHeight: '90vh',
      data: {
        product: {
          id: productId,
          name: productName,
        }
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.productService.deleteProduct(productId).subscribe({
          next: (response) => {
            this.showSuccessFeedback(response.message ?? 'Produto excluído com sucesso!');
            this.fetchProducts(this.currentSearchTerm, this.getApiPageIndex(), this.pageSize(), false);
          },
          error: (error) => {
            this.errorMessage  = error?.error?.message;
            this.showErrorFeedback(this.errorMessage  ?? 'Falha ao excluir o produto. Tente novamente.');
          }
        });
      }
    });
  }

  private getApiPageIndex(): number {
    return this.pageIndex() + 1;
  }

  private showSuccessFeedback(message: string): void {
    this.snackBar.open(message, 'Fechar', {
      duration: 3000,
      panelClass: ['snackbar-success'],
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }

  private showErrorFeedback(message: string): void {
    this.snackBar.open(message, 'Fechar', {
      duration: 3000,
      panelClass: ['snackbar-error'],
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }
}
