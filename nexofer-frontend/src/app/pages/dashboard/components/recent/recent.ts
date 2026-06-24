import { Component } from '@angular/core';
import { TimelineModule } from 'primeng/timeline';

import { LucideAngularModule, TriangleAlert, Package, ShoppingCart, PackagePlus } from 'lucide-angular';

@Component({
  selector: 'app-recent',
  imports: [TimelineModule, LucideAngularModule],
  templateUrl: './recent.html',
  styleUrl: './recent.scss'
})
export class Recent {
  activities = [
    {
      title: 'Sale #1025',
      description: 'Transaction completed successfully.',
      time: '5 min ago',
      status: 'Paid',
      icon: ShoppingCart,
      color: '#10B981'
    },
    {
      title: 'Purchase #205',
      description: 'Restock order sent to supplier.',
      time: '12 min ago',
      icon: Package,
      color: '#3B82F6'
    },
    {
      title: 'Low Stock: Stanley Hammer',
      description: 'Less than 5 units remaining.',
      time: '30 min ago',
      action: 'Reorder Now',
      icon: TriangleAlert,
      color: '#F59E0B'
    },
    {
      title: 'Product Added',
      description: 'New SKU registered: Hammer Drill 20V.',
      time: '1 hour ago',
      icon: PackagePlus,
      color: '#8B5CF6'
    }
  ];
}
