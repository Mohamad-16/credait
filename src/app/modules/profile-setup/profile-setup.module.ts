import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileSelectionComponent } from './page/profile-selection/profile-selection.component';
import { FlexLayoutModule } from '@angular/flex-layout';
import { SharedModule } from 'src/app/shared/shared.module';
import { ProfileSetupRoutingModule } from './profile-setup-routing.module';
import { ProfileSetupComponent } from './page/profile-setup/profile-setup.component';
import { MatButtonModule } from '@angular/material/button';



@NgModule({
  declarations: [ProfileSelectionComponent,ProfileSetupComponent],
  imports: [
    CommonModule,
    FlexLayoutModule,
    SharedModule,
    MatButtonModule,
    ProfileSetupRoutingModule
  ]
})
export class ProfileSetupModule { }
