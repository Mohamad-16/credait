import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegisterLoginRoutingModule } from './registerlogin-routing.module'
import { SharedModule } from '../../shared/shared.module';
import { SignMobileComponent } from './components/sign-mobile/sign-mobile.component';
import { RegistrationComponent } from './components/registration/registration.component';
import { FormsModule } from '@angular/forms';
import { RegistrationLandingComponent } from './page/registration-landing/registration-landing.component';
import { FlexLayoutModule } from '@angular/flex-layout';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { NgxIntlTelInputModule } from 'ngx-intl-tel-input';
import { AngularMaterialModule } from '../../material.module';


@NgModule({
  declarations: [
    RegistrationLandingComponent,
    RegistrationComponent,
    SignMobileComponent
  ],
  imports: [
    CommonModule,
    AngularMaterialModule,
    RegisterLoginRoutingModule,
    FlexLayoutModule,
    SharedModule,
    FormsModule,
    BsDropdownModule.forRoot(),
    NgxIntlTelInputModule,
  ]
})
export class RegisterloginModule { }
