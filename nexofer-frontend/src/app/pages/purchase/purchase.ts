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
import { ToolbarModule } from 'primeng/toolbar';
import { ValidatorService } from 'src/shared/services/validator.service';
import { DatePickerModule } from 'primeng/datepicker';
import { CategoryService } from '../category/services/category.service';
import { Categorie } from 'src/shared/interfaces/base.interface';
import { Subject, takeUntil } from 'rxjs';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-purchase',
  imports: [
    ButtonModule,
    DialogModule,
    DatePickerModule,
    ConfirmDialogModule,
    InputTextModule,
    MultiSelectModule, 
    ReactiveFormsModule,
    SelectModule,
    TableModule, 
    ToolbarModule,
    ToastModule
  ],
  templateUrl: './purchase.html',
  styleUrl: './purchase.scss',
  providers: [ConfirmationService, MessageService]
})
export class Purchase implements OnInit, OnDestroy {
  private categoryService = inject(CategoryService);
  private confirmationService = inject(ConfirmationService);
  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);
  private validatorService = inject(ValidatorService);

  category = signal<Categorie[]>([]);

  purchaseDialog: boolean = false;

  purchaseForm!: FormGroup;
  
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
    return this.validatorService.isValidField(this.purchaseForm, field);
  }
  getErrors(field: string) {
    return this.validatorService.getFieldError(this.purchaseForm, field);
  }

  initForm(){
    this.purchaseForm = this.fb.group({
      supplier_id: ['', [Validators.required]],
      product: ['', [Validators.required]],
      category_id: ['', [Validators.required]],
      code: ['', [Validators.required]],
      count: ['', [Validators.required]],
      price: ['', [Validators.required]],
      total: ['', [Validators.required]],
      date: ['', [Validators.required]],
      isActive: [true]
    });
    this.purchaseForm.reset();
  }

  openNew(){
    this.purchaseDialog = true;
  }

  savePurchase(){

  }

  hideDialog():void{
    this.purchaseForm.reset();
    this.purchaseDialog = false;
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
