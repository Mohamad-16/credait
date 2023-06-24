import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PaymentComponent } from '../home/page/payment/payment.component';
import { CompanyHomeComponent } from '../home/page/company-home/company-home.component';


const routes: Routes = [
  {
    path: 'myPay',
    component: PaymentComponent
  },
  {
    path: 'company',
    component: CompanyHomeComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ApplicationCommonRoutingModule { }
