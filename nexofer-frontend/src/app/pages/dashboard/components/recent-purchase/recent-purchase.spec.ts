import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecentPurchase } from './recent-purchase';

describe('RecentPurchase', () => {
  let component: RecentPurchase;
  let fixture: ComponentFixture<RecentPurchase>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecentPurchase]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecentPurchase);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
