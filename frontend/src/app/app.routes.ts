import { Routes } from '@angular/router';
import { AdminAuthGuard } from './Admin_Dashboard/admin-auth-guard';

import { Home } from './Product_Management/home/home';
import { Cart } from './Shopping_Cart/cart/cart';
import { AdminLoginComponent } from './Admin_Dashboard/admin-login/admin-login';
import { admin } from './Admin_Dashboard/admin/admin';
import { Products } from './Admin_Dashboard/components/products/products';
import { Orders } from './Admin_Dashboard/components/orders/orders';
import { Customers } from './Admin_Dashboard/components/customers/customers';
import { PlaceOrder } from './Order_Management/place-order/place-order';
import { MyProfileComponent } from './User_Authentication/my-profile/my-profile';
import { ViewOrders } from './Order_Management/view-orders/view-orders';
import { Search } from './Product_Management/search/search';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'cart', component: Cart},
  { path: 'admin-login', component: AdminLoginComponent },
  {
    path: 'admin',
    component: admin,
    canActivate: [AdminAuthGuard],
    children: [
      { path: 'products', component: Products },
      { path: 'orders', component: Orders },
      { path: 'customers', component: Customers },
    ],
  },
  { path: 'summary', component: PlaceOrder },
  { path: 'my-profile', component: MyProfileComponent },
  { path: 'view-orders', component: ViewOrders },
  { path: 'search', component: Search },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', component: Home },
];
