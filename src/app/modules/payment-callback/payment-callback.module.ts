import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import  { PaymentCallbackRoutingModule } from './payment-callback.routings'
import { PaymentResultComponent } from './components/payment-result/payment-result.component'

@NgModule({
  declarations: [PaymentResultComponent],
  imports: [
    CommonModule, PaymentCallbackRoutingModule
  ]
})
export class PaymentCallbackModule { }
