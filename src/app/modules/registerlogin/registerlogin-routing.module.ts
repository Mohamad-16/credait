import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RegistrationLandingComponent } from './page/registration-landing/registration-landing.component';
import { RegistrationMobileComponent } from './components/registration-mobile/registration-mobile.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { OtpChangePasswordComponent } from './components/otp-change-password/otp-change-password.component';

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
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RegisterLoginRoutingModule { }
