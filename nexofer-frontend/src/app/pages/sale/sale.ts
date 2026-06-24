import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { SelectModule } from 'primeng/select';

import {
  PackagePlus,
  LucideAngularModule,
  Package,
  ShoppingBasket
} from 'lucide-angular';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-sale',
  imports: [
    ButtonModule,
    DividerModule,
    SelectModule,
    InputGroupModule,
    InputTextModule,
    CardModule,
    LucideAngularModule
  ],
  templateUrl: './sale.html',
  styleUrl: './sale.scss'
})
export class Sale {
  searchMode: 'name' | 'barcode' = 'name';
  icons = { PackagePlus, Package, ShoppingBasket }
  items = Array(0)
}
