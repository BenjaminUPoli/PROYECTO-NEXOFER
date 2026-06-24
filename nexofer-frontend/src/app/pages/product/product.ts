import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';

import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TextareaModule } from 'primeng/textarea';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { Categorie } from 'src/shared/interfaces/base.interface';

import { ValidatorService } from 'src/shared/services/validator.service';
import { CategoryService } from '../category/services/category.service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-product',
  imports: [
    ButtonModule,
    DialogModule,
    ConfirmDialogModule,
    InputTextModule,
    MultiSelectModule, 
    ReactiveFormsModule,
    SelectModule,
    ToolbarModule,
    TagModule,
    TableModule,
    ToastModule,
    TextareaModule
  ],
  templateUrl: './product.html',
  styleUrl: './product.scss',
  providers: [ConfirmationService,MessageService]
})
export class Product implements OnInit, OnDestroy {
  private categoryService = inject(CategoryService)
  private confirmationService = inject(ConfirmationService);
  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);
  private validatorService = inject(ValidatorService);

  category = signal<Categorie[]>([]);

  productDialog: boolean = false;

  productForm!: FormGroup;

  private _destroyer$ = new Subject<void>();

  constructor(){}

  ngOnInit(): void {
    this.initForm(); 
    this.loadCategory();
  }

  ngOnDestroy(): void {
    this._destroyer$.next();
    this._destroyer$.complete();
  }

  isValidField(field: string) {
    return this.validatorService.isValidField(this.productForm, field);
  }
  getErrors(field: string) {
    return this.validatorService.getFieldError(this.productForm, field);
  }

  initForm(){
    this.productForm = this.fb.group({
      code: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(20), Validators.pattern(/^\d+$/)]],
      name: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(20)]],
      purchase_price: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(10), Validators.pattern(/^\d+$/)]],
      sale_price: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(10), Validators.pattern(/^\d+$/)]],
      current_stock: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(10), Validators.pattern(/^\d+$/)]],
      minimum_stock: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(10), Validators.pattern(/^\d+$/)]],
      category_id: ['', [Validators.required]],
      supplier_id: ['', [Validators.required]],
      description: ['', [Validators.min(5), Validators.maxLength(30)]],
      isActive: [true]
    });
    this.productForm.reset();
  }

  openNew(){
    this.productDialog = true;
  }

  saveProduct(){

  }

  hideDialog():void{
    this.productForm.reset();
    this.productDialog = false;
  }

  private loadCategory():void{
    this.categoryService.getCategory().pipe(takeUntil(this._destroyer$)).subscribe({
      next: (category)=>{
        this.category.set(category)
      },
      error: () =>{
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se logro cargar los datos de la categoria', life: 8000 })
      }
    })
  }
}
