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



@NgModule({
  declarations: [
    SearchCandidateComponent,
    CompanyDreamCredentialComponent,
    PreciseFilterComponent,
    StandardSearchComponent,
    SearchResultComponent,
    SearchCandidateProfileComponent
  ],
  imports: [
    CommonModule,
    SearchRoutingModule,
    SharedModule,
    FlexLayoutModule,
    ApplicationCommonModule,
    AngularMaterialModule
  ]
})
export class SearchModule { }
