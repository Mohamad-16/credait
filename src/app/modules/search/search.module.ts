import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchCandidateComponent } from './page/search-candidate/search-candidate.component';
import { CompanyDreamCredentialComponent } from './components/company-dream-credential/company-dream-credential.component';
import { PreciseFilterComponent } from './components/precise-filter/precise-filter.component';
import { StandardSearchComponent } from './components/standard-search/standard-search.component';
import { SearchRoutingModule } from './search-routing.module';
import { SearchResultComponent } from './page/search-result/search-result.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { FlexLayoutModule } from '@angular/flex-layout';
import { ApplicationCommonModule } from '../application-common/application-common.module';
import { AngularMaterialModule } from 'src/app/material.module';
import { SearchCandidateProfileComponent } from './page/search-candidate-profile/search-candidate-profile.component';
import { RequestContactDetailPopupComponent } from './page/request-contact-detail-popup/request-contact-detail-popup.component';
import { CredentialShowPopupComponent } from './page/credential-show-popup/credential-show-popup.component';
import { TraitMatrixDialogComponent } from './components/trait-matrix-dialog/trait-matrix-dialog.component';
import { AssignHRComponent } from './page/assign-hr/assign-hr.component';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { MatRippleModule } from '@angular/material/core';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog'
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SearchServices } from 'src/app/data/service/search.services';
import { GooglePlaceModule } from "ngx-google-places-autocomplete";


@NgModule({
  declarations: [
    SearchCandidateComponent,
    CompanyDreamCredentialComponent,
    PreciseFilterComponent,
    StandardSearchComponent,
    SearchResultComponent,
    SearchCandidateProfileComponent,
    RequestContactDetailPopupComponent,
    CredentialShowPopupComponent,
    TraitMatrixDialogComponent,
    AssignHRComponent
  ],
  imports: [
    CommonModule, MatProgressBarModule,
    SearchRoutingModule,
    SharedModule,
    FlexLayoutModule,
    GooglePlaceModule,
    ApplicationCommonModule,
    AngularMaterialModule, MatFormFieldModule,
    MatInputModule, MatRippleModule, FormsModule, ReactiveFormsModule, MatChipsModule
  ],
  exports: [MatFormFieldModule,
    MatInputModule, MatRippleModule
  ],
  providers: [{ provide: MatDialogRef, useValue: {} }]
})
export class SearchModule { }
