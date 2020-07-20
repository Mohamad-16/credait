import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ProfileSelectionComponent } from './page/profile-selection/profile-selection.component';
import { ProfileSetupComponent } from './page/profile-setup/profile-setup.component';
import { CompanyRegistrationComponent } from '../application-common/components/company-registration/company-registration.component';


const routes: Routes = [
  {
    path: '',
    redirectTo: '/profile-setup/profile-register'
    // component: ProfileSelectionComponent
  },
  {
    path: 'profile-register',
    component: ProfileSetupComponent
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
export class ProfileSetupRoutingModule { }
