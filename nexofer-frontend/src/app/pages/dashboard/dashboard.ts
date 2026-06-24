import { Component } from '@angular/core';
import { StatsWidget } from './components/statswidget';
import { RecentPurchase } from './components/recent-purchase/recent-purchase';
import { LowStock } from './components/low-stock/low-stock';
import { Sale } from './components/sale/sale';
import { Purchase } from './components/purchase/purchase';
import { Top } from './components/top/top';
import { Recent } from './components/recent/recent';

@Component({
    selector: 'app-dashboard',
    imports: [StatsWidget, RecentPurchase, LowStock, Sale, Purchase, Top, Recent],
    template: `
        <div class="grid grid-cols-12 gap-8">
            <app-stats-widget class="contents" />
            <div class="col-span-12 xl:col-span-6">
                <app-sale/>
                <app-recent-purchase/>
                <app-top/>
            </div>
            <div class="col-span-12 xl:col-span-6">
                <app-purchase/>
                <app-low-stock/>
                <app-recent/>
            </div>
        </div>
    `
})
export class Dashboard {}
