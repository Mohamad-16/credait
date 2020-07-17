import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileSelectionComponent } from './page/profile-selection/profile-selection.component';
import { FlexLayoutModule } from '@angular/flex-layout';
import { SharedModule } from 'src/app/shared/shared.module';
import { ProfileSetupRoutingModule } from './profile-setup-routing.module';
import { ProfileSetupComponent } from './page/profile-setup/profile-setup.component';
import { ApplicationCommonModule } from '../application-common/application-common.module';
import { AngularMaterialModule } from '../../material.module';
import { MatDialogModule ,MatDialogRef} from '@angular/material/dialog';
import {MatCheckboxModule} from '@angular/material/checkbox';


@NgModule({
  declarations: [ProfileSelectionComponent,ProfileSetupComponent],
  imports: [
    CommonModule,
    FlexLayoutModule,
    MatDialogModule,
    SharedModule,
    ApplicationCommonModule,
    ProfileSetupRoutingModule,
    AngularMaterialModule,
    MatCheckboxModule
  ],
  providers:[ {
    provide: MatDialogRef,
    useValue: {}
  }]
})
export class ProfileSetupModule { }
