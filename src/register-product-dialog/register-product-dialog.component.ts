import { Component, Inject, OnInit } from '@angular/core';
import { MatButtonModule } from "@angular/material/button";
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from "@angular/material/icon";
import { DialogModule } from "@angular/cdk/dialog";
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Product } from '../products/model/product.model';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { Category } from '../app/enums/category.enum';
import { CategoryLabels } from '../app/enums/category.labels';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register-product-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatFormFieldModule,
    DialogModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule
  ],
  templateUrl: './register-product-dialog.component.html',
  styleUrl: './register-product-dialog.component.scss'
})
export class RegisterProductDialogComponent implements OnInit {

  categoryValues: Category[] = [];
  public categoryLabels = CategoryLabels;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { product: Product },
    private dialogRef: MatDialogRef<RegisterProductDialogComponent>
  ) { }

  ngOnInit(): void {
    this.categoryValues = Object.keys(Category)
      .filter(key => !isNaN(Number(key)))
      .map(key => Number(key) as Category);

    console.log(this.categoryValues);
  }

  categoryLabel(cat: Category | number | string): string {
    const id = Number(cat) as Category;
    return CategoryLabels[id] ?? 'Desconhecido';
  }

  isSaveDisabled(): boolean {
    const categorySelected = this.data.product.category;
      return categorySelected === 0 || categorySelected === null || categorySelected === undefined;
  }

  saveProduct(): void {
    this.dialogRef.close(this.data.product);
  }
}
