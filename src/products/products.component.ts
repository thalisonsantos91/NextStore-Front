import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

import { Product } from '../app/models/product.model';
import { ProductApiService } from '../app/services/product-api.service';
import { finalize } from 'rxjs/operators';
import { CategoryOptions } from '../app/enums/category.options';
import { CategoryLabels } from '../app/enums/category.labels';
import { Category } from '../app/enums/category.enum';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { EditProductDialogComponent } from '../edit-product-dialog/edit-product-dialog.component';
import { RegisterProductDialogComponent } from '../register-product-dialog/register-product-dialog.component';
import { DeleteProductDialogComponent } from '../delete-product-dialog/delete-product-dialog.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';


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
export class ProductsComponent implements OnInit {
  allProducts = signal<Product[]>([]);
  loading = signal(false);
  error = signal('');
  categoryOptions = CategoryOptions;
  private searchTerm: string | undefined;
  totalRecords = signal(0);

  // Paginator signals
  pageSize = signal(10);
  pageIndex = signal(0);

  products = computed(() => {
    const all = this.allProducts();
    const size = this.pageSize();
    const index = this.pageIndex();
    const startIndex = index * size;
    const endIndex = startIndex + size;
    return all.slice(startIndex, endIndex);
  });

  constructor(
    private productService: ProductApiService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private router: Router
  ) {
    const navigation = this.router.getCurrentNavigation();
    this.searchTerm = navigation?.extras?.state?.['search'];
  }

  ngOnInit(): void {
    if (this.searchTerm) {
      this.fetchProducts(this.searchTerm);
    } else {
      this.fetchProducts();
    }
  }

  handlePageEvent(event: PageEvent) {
    this.pageSize.set(event.pageSize);
    this.pageIndex.set(event.pageIndex);
  }

  fetchProducts(name?: string, pageIndex: number = 0, pageSize: number = 10): void {
    this.loading.set(true);
    this.error.set('');
    this.productService
      .getProducts(name)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success && Array.isArray(response.data)) {
            this.allProducts.set(response.data);
            this.totalRecords.set(response.totalRecords);
          } else {
            this.error.set('Formato de dados inválido da API.');
          }
        },
        error: () => {
          this.error.set('Erro ao carregar produtos');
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
          next: (savedProduct) => {
            // SUCESSO!
            console.log('Produto salvo com sucesso:', savedProduct);
            this.showSuccessFeedback('Produto atualizado com sucesso!');

            // Opcional: Atualize a lista local para refletir a mudança instantaneamente
            this.updateProductInList(savedProduct.success ? savedProduct.data : updatedProduct);
          },
          error: (err) => {
            // ERRO!
            console.error('Erro ao salvar o produto:', err);
            this.showErrorFeedback('Falha ao atualizar o produto. Tente novamente.');
          }
        });
      }
    });
  }

  private updateProductInList(updatedProduct: Product): void {
    const index = this.products().findIndex(p => p.id === updatedProduct.id);
    if (index !== -1) {
      this.products()[index] = updatedProduct;
    }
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
          next: (savedProduct) => {
            // SUCESSO!
            console.log('Produto salvo com sucesso:', savedProduct);
            this.showSuccessFeedback('Produto cadastrado com sucesso!');

            // Opcional: Atualize a lista local para refletir a mudança instantaneamente
            this.fetchProducts();
          },
          error: (err) => {
            // ERRO!
            console.error('Erro ao salvar o produto:', err);
            this.showErrorFeedback('Falha ao atualizar o produto. Tente novamente.');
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
        const updatedProduct: Product = result;
        this.productService.deleteProduct(productId).subscribe({
          next: () => {
            // SUCESSO!
            console.log('Produto excluído com sucesso');
            this.showSuccessFeedback('Produto excluído com sucesso!');
            // Atualize a lista local para refletir a mudança instantaneamente
            this.allProducts.set(this.allProducts().filter(p => p.id !== productId));
          },
          error: (err) => {
            // ERRO!    
            console.error('Erro ao excluir o produto:', err);
            this.showErrorFeedback('Falha ao excluir o produto. Tente novamente.');
          }
        });
      }
    });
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
      duration: 5000,
      panelClass: ['snackbar-error'],
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }
}