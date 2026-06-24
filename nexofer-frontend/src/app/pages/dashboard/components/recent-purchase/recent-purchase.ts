import { Component } from '@angular/core';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-recent-purchase',
  imports: [TableModule],
  templateUrl: './recent-purchase.html',
  styleUrl: './recent-purchase.scss'
})
export class RecentPurchase {
  products:any[] = [];

  ngOnInit(){
    this.initInfo();
  }

  initInfo(){
    this.products = [
      { name: 'tornillo 3"/2', count: '25', price: '5.500', total: '137.500', date: '05/05/2026', status: 'Recibida' },
      { name: 'tornillo 3"/2', count: '25', price: '5.500', total: '137.500', date: '05/05/2026', status: 'Pendiente' },
      { name: 'tornillo 3"/2', count: '25', price: '5.500', total: '137.500', date: '05/05/2026', status: 'Pendiente' },
      { name: 'tornillo 3"/2', count: '25', price: '5.500', total: '137.500', date: '05/05/2026', status: 'Pendiente' },
      { name: 'tornillo 3"/2', count: '25', price: '5.500', total: '137.500', date: '05/05/2026', status: 'Recibida' },
      { name: 'tornillo 3"/2', count: '25', price: '5.500', total: '137.500', date: '05/05/2026', status: 'Recibida' },
      { name: 'tornillo 3"/2', count: '25', price: '5.500', total: '137.500', date: '05/05/2026', status: 'Pendiente' }
    ]
  }
}
