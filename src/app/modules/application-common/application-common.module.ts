import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AvailableFlagComponent } from './components/available-flag/available-flag.component';
import { PastCredentialComponent, IndustryDialog, NewFieldAddDialog } from './components/past-credential/past-credential.component';
import { FutureCredentialComponent, NewFieldAddDialogFuture, FutureIndustryDialog } from './components/future-credential/future-credential.component';
import { DreamCredentialComponent, DreamSubject, NewFieldAddDialogDream } from './components/dream-credential/dream-credential.component';
import { TraitMatrixComponent } from './components/trait-matrix/trait-matrix.component';
import { AngularMaterialModule } from '../../material.module';
import { SharedModule } from '../../shared/shared.module';
import { GooglePlaceModule } from 'ngx-google-places-autocomplete';
import { FlexLayoutModule } from '@angular/flex-layout';



@NgModule({
  declarations: [
    AvailableFlagComponent,
    PastCredentialComponent,
    FutureCredentialComponent,
    DreamCredentialComponent,
    TraitMatrixComponent,
    IndustryDialog,
    NewFieldAddDialog,
    NewFieldAddDialogFuture,
    FutureIndustryDialog,
    DreamSubject,
    NewFieldAddDialogDream
  ],
  exports:[
    AvailableFlagComponent,
    PastCredentialComponent,
    FutureCredentialComponent,
    DreamCredentialComponent,
    TraitMatrixComponent,
    IndustryDialog,
    NewFieldAddDialog,
    NewFieldAddDialogFuture,
    FutureIndustryDialog,
    DreamSubject,
    NewFieldAddDialogDream
  ],
  imports: [
    CommonModule,
    AngularMaterialModule,
    SharedModule,
    GooglePlaceModule,
    FlexLayoutModule
  ]
})
export class ApplicationCommonModule { }
