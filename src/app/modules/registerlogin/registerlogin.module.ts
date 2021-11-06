import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegisterLoginRoutingModule } from './registerlogin-routing.module'
import { SharedModule } from '../../shared/shared.module';
import { SignMobileComponent } from './components/sign-mobile/sign-mobile.component';
import { RegistrationComponent } from './components/registration/registration.component';
import { FormsModule } from '@angular/forms';
import { RegistrationLandingComponent } from './page/registration-landing/registration-landing.component';
import { FlexLayoutModule } from '@angular/flex-layout';
// import { NgxMatIntlTelInputModule } from 'ngx-mat-intl-tel-input'
import { IntlTelInputNgModule } from 'intl-tel-input-ng'
import { AngularMaterialModule } from '../../material.module';
import { RegistrationMobileComponent } from './components/registration-mobile/registration-mobile.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { OtpChangePasswordComponent } from './components/otp-change-password/otp-change-password.component';

@NgModule({
  declarations: [
    RegistrationLandingComponent,
    RegistrationComponent,
    SignMobileComponent,
    RegistrationMobileComponent,
    ForgotPasswordComponent,
    OtpChangePasswordComponent,
  ],
  imports: [
    CommonModule,
    AngularMaterialModule,
    RegisterLoginRoutingModule,
    FlexLayoutModule,
    SharedModule,
    FormsModule,
    // NgxMatIntlTelInputModule
    IntlTelInputNgModule.forRoot()
  ],
})
export class RegisterloginModule { }
