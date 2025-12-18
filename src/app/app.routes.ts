import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { authGuard } from './authentication/auth.guard';
import { Home } from './home/home';
import { MerchantComponent } from './merchant/merchant';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'home',
    component:Home ,
    canActivate: [authGuard]
  },
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path:'merchant',
    component:MerchantComponent,
    canActivate: [authGuard]
  },{
    path:'transaction-report',
    component:Home,
    canActivate: [authGuard]
  }
];
