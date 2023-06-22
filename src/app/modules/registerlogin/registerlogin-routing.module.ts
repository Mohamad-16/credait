import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RegistrationLandingComponent } from './page/registration-landing/registration-landing.component';
import { RegistrationMobileComponent } from './components/registration-mobile/registration-mobile.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { OtpChangePasswordComponent } from './components/otp-change-password/otp-change-password.component';
import { ProfilePurchaseComponent } from './components/profile-purchace/profile-purchace.component';
import { PurchaseTokenComponent } from './components/purchase-token/purchase-token.component';
import { PaymentComponent } from '../home/page/payment/payment.component';
import { CompanyRegistrationComponent } from '../application-common/components/company-registration/company-registration.component';

const routes: Routes = [
  {
    path: '',
    component: RegistrationLandingComponent
  },
  {
    path: 'registration-mobile',
    component: RegistrationMobileComponent
  },
  {
    path: 'forgot',
    component: ForgotPasswordComponent
  },
  {
    path: 'changePassword',
    component: OtpChangePasswordComponent
  },
  {
    path: 'profile-purchace',
    component: ProfilePurchaseComponent
  },
  {
    path: 'purchace-token',
    component: PurchaseTokenComponent
  },
  {
    path: 'mypay',
    component: PaymentComponent
  },
  {
    path: 'company-register',
    component: CompanyRegistrationComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RegisterLoginRoutingModule { }
