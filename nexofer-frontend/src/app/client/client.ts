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

import { ValidatorService } from 'src/shared/services/validator.service';
import { ClientInterface } from './interfaces/client.interface';
import { DocumentService } from '@/pages/document/services/document.service';
import { Subject, takeUntil } from 'rxjs';
import { Param } from 'src/shared/interfaces/base.interface';

@Component({
  selector: 'app-client',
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
  ],
  templateUrl: './client.html',
  styleUrl: './client.scss',
  providers: [ConfirmationService,MessageService]
})
export class Client implements OnInit, OnDestroy{
  private documentService = inject(DocumentService);
  private confirmationService = inject(ConfirmationService);
  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);
  private validatorService = inject(ValidatorService);

  users = signal<ClientInterface[]>([]);
  documentTypes = signal<Param[]>([]);

  clientDialog: boolean = false;

  clientForm!: FormGroup;

  private _destroyer$ = new Subject<void>();

  constructor(){}

  ngOnInit(): void {
    this.initForm(); 
    this.loadDocument();
  }

  ngOnDestroy(): void {
    this._destroyer$.next();
    this._destroyer$.complete();
  }

  isValidField(field: string) {
    return this.validatorService.isValidField(this.clientForm, field);
  }
  getErrors(field: string) {
    return this.validatorService.getFieldError(this.clientForm, field);
  }

  initForm(){
    this.clientForm = this.fb.group({
      documentTypeId: ['', [Validators.required]],
      documentNumber: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(10), Validators.pattern(/^\d+$/)]],
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)]],
      telephone: ['', [Validators.required, Validators.minLength(7), Validators.maxLength(15), Validators.pattern(/^\d+$/)]],
      addres: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(50)]],
      isActive: [true]
    })
    this.clientForm.reset();
  }

  openNew(){
    this.clientDialog = true;
  }

  saveClient(){

  }

  hideDialog():void{
    this.clientForm.reset();
    this.clientDialog = false;
  }

  private loadDocument():void{
    this.documentService.getDocument().pipe(takeUntil(this._destroyer$)).subscribe({
      next: (document)=>{
        this.documentTypes.set(document)
      },
      error: () =>{
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se logro cargar los datos de los documentos', life: 8000 })
      }
    })
  }
}
