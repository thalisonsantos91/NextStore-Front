import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { finalize } from 'rxjs';
import { Customer } from './model/customer.model';
import { CustomerService } from './service/customer.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customer',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressBarModule
  ],
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.scss'
})
export class CustomerComponent implements OnInit {
  private fb = inject(FormBuilder);
  private customerService = inject(CustomerService);
  private snackBar = inject(MatSnackBar);
  loading = signal(false);
  form!: FormGroup;
  private router = inject(Router);

  private currentCustomerId: string | null = null;

  ngOnInit(): void {
    this.initForm();
    this.loadData();
  }

  private initForm(): void {
    this.form = this.fb.nonNullable.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: [{ value: '', disabled: true }, [Validators.required, Validators.email]],
      address: [''],
      password: ['']
    });
  }

  private loadData(): void {
    this.loading.set(true);

    this.customerService.getCustomerByEmail()
      .pipe(
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.populateForm(response.data);
          } else {
            this.showNotification(response.message || 'Falha ao carregar dados.', 'error');
          }
        },
        error: () => this.showNotification('Erro de conexão ao buscar dados.', 'error')
      });
  }

  private populateForm(data: Customer): void {
    this.currentCustomerId = data.id;

    this.form.patchValue({
      name: data.name,
      email: data.email,
      address: data.address,
      password: ''
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.loading.set(true);

    const payload: Customer = {
      ...this.form.getRawValue(),
      id: this.currentCustomerId
    };

    this.customerService.updateCustomer(payload)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => {
          if (res.success) {
            this.showNotification('Dados atualizados com sucesso!', 'success');
            this.router.navigate(['/home']);
          } else {
            this.showNotification(res.message, 'error');
          }
        },
        error: () => this.showNotification('Erro ao salvar alterações.', 'error')
      });
  }


  private showNotification(message: string, type: 'success' | 'error'): void {
    this.snackBar.open(message, 'Fechar', {
      duration: 3000,
      panelClass: type === 'error' ? ['snackbar-error'] : ['snackbar-success'],
      horizontalPosition: 'end',
      verticalPosition: 'top'
    });
  }
}