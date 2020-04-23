import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileSelectionComponent } from './page/profile-selection/profile-selection.component';
import { FlexLayoutModule } from '@angular/flex-layout';
import { SharedModule } from 'src/app/shared/shared.module';
import { ProfileSetupRoutingModule } from './profile-setup-routing.module';
import { ProfileSetupComponent } from './page/profile-setup/profile-setup.component';
import { ApplicationCommonModule } from '../application-common/application-common.module';
import { AngularMaterialModule } from '../../material.module';
import { CompanyRegistrationPageComponent } from './page/company-registration-page/company-registration-page.component';
import { MatDialogModule } from '@angular/material/dialog';



@NgModule({
  declarations: [ProfileSelectionComponent,ProfileSetupComponent, CompanyRegistrationPageComponent],
  imports: [
    CommonModule,
    FlexLayoutModule,
    MatDialogModule,
    SharedModule,
    ApplicationCommonModule,
    ProfileSetupRoutingModule,
    AngularMaterialModule
  ]
})
export class ProfileSetupModule { }
