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
import { CompanyRegistrationComponent, CompanyRegistrationDialog } from './components/company-registration/company-registration.component';
import { CredentialsPickerDialogComponent } from './components/credentials-picker-dialog/credentials-picker-dialog.component';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { BreadCrumbComponent } from './components/breadCrumb/breadCrumb.component';
import { NgxMatIntlTelInputModule } from 'ngx-mat-intl-tel-input'
import { ApplicationCommonRoutingModule } from './application-common-routing.module';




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
    NewFieldAddDialogDream,
    CompanyRegistrationComponent,
    CompanyRegistrationDialog,
    CredentialsPickerDialogComponent,
    BreadCrumbComponent
  ],
  exports: [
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
    NewFieldAddDialogDream,
    CompanyRegistrationComponent,
    CompanyRegistrationDialog,
    CredentialsPickerDialogComponent,
    InfiniteScrollModule,
    BreadCrumbComponent
  ],
  imports: [
    CommonModule,
    AngularMaterialModule,
    SharedModule,
    GooglePlaceModule,
    FlexLayoutModule,
    InfiniteScrollModule,
    NgxMatIntlTelInputModule,
    ApplicationCommonRoutingModule
  ],
  entryComponents: [CompanyRegistrationDialog]
})
export class ApplicationCommonModule { }
