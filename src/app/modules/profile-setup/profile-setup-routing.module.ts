import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ProfileSelectionComponent } from './page/profile-selection/profile-selection.component';
import { ProfileSetupComponent } from './page/profile-setup/profile-setup.component';
import { CompanyRegistrationPageComponent } from './page/company-registration-page/company-registration-page.component';


const routes: Routes = [
  {
    path: '',
    component: ProfileSelectionComponent
  },
  {
    path: 'profile-register',
    component: ProfileSetupComponent
  },
  {
    path: 'company-register',
    component: CompanyRegistrationPageComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProfileSetupRoutingModule { }
