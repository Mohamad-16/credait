import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RegistrationLandingComponent } from './page/registration-landing/registration-landing.component';

const routes: Routes = [
  {
    path: '',
    component: RegistrationLandingComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RegisterLoginRoutingModule { }
