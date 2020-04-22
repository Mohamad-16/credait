import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegisterLoginRoutingModule } from './registerlogin-routing.module'
import { SharedModule } from '../../shared/shared.module';
import { LandingPageComponent } from './page/landing-page/landing-page.component';
import { SignMobileComponent } from './page/sign-mobile/sign-mobile.component';
import { RegistrationComponent } from './page/registration/registration.component';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import {MatRadioModule} from '@angular/material/radio';
import { RegistrationLandingComponent } from './page/registration-landing/registration-landing.component';
import {MatTooltipModule} from '@angular/material/tooltip';
import { FlexLayoutModule } from '@angular/flex-layout';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { NgxIntlTelInputModule } from 'ngx-intl-tel-input';


@NgModule({
  declarations: [
    RegistrationLandingComponent,
    LandingPageComponent,
    RegistrationComponent,
    SignMobileComponent,
  ],
  imports: [
    CommonModule,
    RegisterLoginRoutingModule,
    FlexLayoutModule,
    SharedModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    FormsModule,
    MatRadioModule,
    MatTooltipModule,
    BsDropdownModule.forRoot(),
    NgxIntlTelInputModule,
  ]
})
export class RegisterloginModule { }
