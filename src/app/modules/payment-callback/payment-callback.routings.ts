import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PaymentResultComponent } from './components/payment-result/payment-result.component';
import { ProfilecreationCallbackComponent } from '../registerlogin/components/profilecreation-callback/profilecreation-callback.component';
import { PaymentComponent } from '../home/page/payment/payment.component';


const routes: Routes = [
  {
    path: '',
    component: PaymentResultComponent
  },
  {
    path: 'profile-creation',
    component: ProfilecreationCallbackComponent
  },
  {
    path: 'myPay',
    component: PaymentComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentCallbackRoutingModule { }
