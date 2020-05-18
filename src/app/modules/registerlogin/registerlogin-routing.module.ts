import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RegistrationLandingComponent } from './page/registration-landing/registration-landing.component';
import { RegistrationMobileComponent } from './components/registration-mobile/registration-mobile.component';

const routes: Routes = [
  {
    path: '',
    component: RegistrationLandingComponent
  },
  {
    path: 'registration-mobile',
    component: RegistrationMobileComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RegisterLoginRoutingModule { }
