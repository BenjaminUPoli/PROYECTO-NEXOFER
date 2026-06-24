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
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { Subject, takeUntil } from 'rxjs';

import { ValidatorService } from 'src/shared/services/validator.service';
import { SupplierInterface } from './interfaces/supplier.interface';
import { SupplierService } from './services/supplier.service';
import { ResponseMessage } from 'src/shared/interfaces/base.interface';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-supplier',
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
    TooltipModule
  ],
  templateUrl: './supplier.html',
  styleUrl: './supplier.scss',
  providers: [ConfirmationService,MessageService]
})
export class Supplier implements OnInit, OnDestroy{
  private supplierService = inject(SupplierService);
  private confirmationService = inject(ConfirmationService);
  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);
  private validatorService = inject(ValidatorService);

  supplier = signal<SupplierInterface[]>([]);

  supplierDialog: boolean = false;
  supplierSelect: SupplierInterface | null = null;

  supplierForm!: FormGroup;

  private _destroyer$ = new Subject<void>();

  constructor(){}

  ngOnInit(): void {
    this.initForm(); 
    this.loadSupplier();
  }

  ngOnDestroy(): void {
    this._destroyer$.next();
    this._destroyer$.complete();
  }

  isValidField(field: string) {
    return this.validatorService.isValidField(this.supplierForm, field);
  }
  getErrors(field: string) {
    return this.validatorService.getFieldError(this.supplierForm, field);
  }

  initForm(){
    this.supplierForm = this.fb.group({
      nit: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(12), Validators.pattern(/^\d+$/)]],
      company_name: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(15)]],
      contact_name: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(15)]],
      email: ['', [Validators.required, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)]],
      telephone: ['', [Validators.required, Validators.minLength(7), Validators.maxLength(15), Validators.pattern(/^\d+$/)]],
      addres: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(50)]]
    })
  }

  openNew(){
    this.supplierSelect = null;
    this.supplierForm.reset();
    this.supplierDialog = true;
  }

  saveSupplier(){
    if (this.supplierForm.invalid) {
      this.supplierForm.markAllAsTouched();
      return;
    }
    const formValue = this.supplierForm.value as { nit:string; company_name:string; contact_name:string; email:string; telephone:string; addres:string; isActive:boolean }
    const $req =  this.supplierSelect ? this.supplierService.updateSupplier(this.supplierSelect.id, formValue) : this.supplierService.postSupplier(formValue)
    $req.pipe(takeUntil(this._destroyer$)).subscribe({
      next:(response:ResponseMessage)=>{
        this.messageService.add({ severity: response.severity, summary: response.summary, detail: response.detail, life: response.life });
        if(response.status === 201){
          this.hideDialog();
          this.loadSupplier();
          this.supplierSelect = null;
        }
      },
      error:()=>{
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se logro crear el proveedor', life: 8000 })
      }
    })
  }

  openEdit(supplier:SupplierInterface):void{
    this.supplierSelect = supplier;
    this.supplierForm.patchValue({
      nit:            supplier.nit,
      company_name:   supplier.company_name,
      contact_name:   supplier.contact_name,
      email:          supplier.email,
      telephone:      supplier.telephone,
      addres:         supplier.addres
    });
    this.supplierDialog = true;
  }

  loadSupplier():void{
    this.supplierService.getSupplier().pipe(takeUntil(this._destroyer$)).subscribe({
      next:(supplier)=>{
        this.supplier.set(supplier)
      },
      error: () =>{
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se logro cargar los datos de los proveedores', life: 8000 })
      }
    })
  }

  changeSupplier(id:string){
    this.supplierService.deleteSupplier(id).pipe(takeUntil(this._destroyer$)).subscribe({
      next:(response:ResponseMessage)=>{
        this.messageService.add({ severity: response.severity, summary: response.summary, detail: response.detail, life: response.life });
        if(response.status === 201){
          this.loadSupplier();
        }
      },
      error: () =>{
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se logro cambiar el estado del proveedor', life: 8000 })
      }
    })
  }

  hideDialog():void{
    this.supplierForm.reset();
    this.supplierDialog = false;
    this.supplierSelect = null;
  }

  getSeverity(status: boolean): 'success' | 'danger' {
    return status ? 'success' : 'danger';
  }
  
}
