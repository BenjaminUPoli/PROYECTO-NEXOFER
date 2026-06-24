import { Routes } from '@angular/router';
import { AppLayout } from './app/layout/component/app.layout';
import { Dashboard } from './app/pages/dashboard/dashboard';
import { Client } from '@/client/client';
import { Product } from '@/pages/product/product';
import { Supplier } from '@/pages/supplier/supplier';
import { Category } from '@/pages/category/category';
import { Sale } from '@/pages/sale/sale';
import { Purchase } from '@/pages/purchase/purchase';
import { Document } from '@/pages/document/document';

export const appRoutes: Routes = [
    {
        path: '',
        component: AppLayout,
        children: [
            { path: '', component: Dashboard },
            { path: 'pages', loadChildren: () => import('./app/pages/pages.routes') },
            { path: 'client', component: Client },
            { path: 'product', component: Product },
            { path: 'purchase', component: Purchase},
            { path: 'supplier', component: Supplier },
            { path: 'sale', component: Sale },
            { path: 'category', component: Category },
            { path: 'document', component: Document }
        ]
    },
    { path: 'auth', loadChildren: () => import('./app/pages/auth/auth.routes') },
    { path: '**', redirectTo: '/notfound' }
];
