import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileSelectionComponent } from './page/profile-selection/profile-selection.component';
import { FlexLayoutModule } from '@angular/flex-layout';
import { SharedModule } from 'src/app/shared/shared.module';
import { ProfileSetupRoutingModule } from './profile-setup-routing.module';



@NgModule({
  declarations: [ProfileSelectionComponent],
  imports: [
    CommonModule,
    FlexLayoutModule,
    SharedModule,
    ProfileSetupRoutingModule
  ]
})
export class ProfileSetupModule { }
