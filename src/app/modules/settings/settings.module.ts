import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { FlexLayoutModule } from '@angular/flex-layout';
import { ApplicationCommonModule } from '../application-common/application-common.module';
import { AngularMaterialModule } from 'src/app/material.module';

import {MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatInputModule } from '@angular/material/input';
import { SettingsRoutingModule } from './settings.routings';
import { SettingComponent } from './components/setting/setting.component';
import {MatRadioModule} from '@angular/material/radio';
import {MatButtonToggleModule} from '@angular/material/button-toggle';
import { DeactivateReasonPopupComponent } from './components/deactivate-reason-popup/deactivate-reason-popup.component';
@NgModule({
  declarations: [
    SettingComponent,DeactivateReasonPopupComponent
  ],
  imports: [
    CommonModule,SettingsRoutingModule,
    SharedModule,
    FlexLayoutModule,
    ApplicationCommonModule,
    AngularMaterialModule,
    FormsModule,ReactiveFormsModule,MatCheckboxModule,MatInputModule,MatDialogModule,
    MatRadioModule,MatButtonToggleModule
  ],
  providers:[{
    provide: MatDialogRef,
    useValue: {}
  }],
  entryComponents:[DeactivateReasonPopupComponent],
  exports:[]
})
export class settingModule { }
