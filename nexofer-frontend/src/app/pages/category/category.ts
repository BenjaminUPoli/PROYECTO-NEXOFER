import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { TextareaModule } from 'primeng/textarea';
import { ToolbarModule } from 'primeng/toolbar';
import { Subject, takeUntil } from 'rxjs';
import { Categorie } from 'src/shared/interfaces/base.interface';
import { ValidatorService } from 'src/shared/services/validator.service';
import { CategoryService } from './services/category.service';
import { ToastModule } from 'primeng/toast';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-category',
  imports: [
    TableModule, 
    ToolbarModule,
    ReactiveFormsModule, 
    ButtonModule, 
    DialogModule, 
    TextareaModule, 
    InputTextModule,
    ToastModule,
    TagModule
  ],
  templateUrl: './category.html',
  styleUrl: './category.scss',
  providers: [ConfirmationService,MessageService]
})
export class Category implements OnInit, OnDestroy{
  private categoryService = inject(CategoryService);
  private confirmationService = inject(ConfirmationService);
  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);
  private validatorService = inject(ValidatorService);

  category = signal<Categorie[]>([]);

  categoryDialog:boolean = false;
  categoryForm!: FormGroup;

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
    return this.validatorService.isValidField(this.categoryForm, field);
  }
  getErrors(field: string) {
    return this.validatorService.getFieldError(this.categoryForm, field);
  }

  initForm(){
    this.categoryForm = this.fb.group({
      code: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(20)]],
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(20)]],
      description: ['', [Validators.minLength(5), Validators.maxLength(20)]],
    })
  }

  openNew(){
    this.categoryDialog = true;
  }

  saveCategory(){

  }

  hideDialog():void{
    this.categoryForm.reset();
    this.categoryDialog = false;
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

  getSeverity(status: boolean): 'success' | 'danger' {
    return status ? 'success' : 'danger';
  }
}
