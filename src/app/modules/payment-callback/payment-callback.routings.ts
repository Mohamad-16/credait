import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PaymentResultComponent } from './components/payment-result/payment-result.component';


const routes: Routes = [
  {
    path: '',
    component: PaymentResultComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentCallbackRoutingModule { }
