import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatDialogModule } from '@angular/material/dialog';
import { ApplicationCommonModule } from '../application-common/application-common.module';
import { ProfileSetupRoutingModule } from '../profile-setup/profile-setup-routing.module';
import { AngularMaterialModule } from 'src/app/material.module';
import { AssociateProfileComponent } from './page/associate-profile/associate-profile.component';
import { CompanyHomeComponent } from './page/company-home/company-home.component';
import { ProfilePageComponent } from './page/profile-page/profile-page.component';
import { CredaitInboxComponent } from './page/credait-inbox/credait-inbox.component';
import { InboxDetailComponent } from './page/inbox-detail/inbox-detail.component';
import { ActiveSearchComponent } from './page/active-search/active-search.component';
import { ProfileViewComponent, ProfileEditDialog } from './components/profile-view/profile-view.component';
import { CredentialsViewComponent, CredentialsEditDialog } from './components/credentials-view/credentials-view.component';
import { DreamJobViewComponent, DreamEditDialog } from './components/dream-job-view/dream-job-view.component';
import { FlagsViewComponent, FlagEditDialog } from './components/flags-view/flags-view.component';
import { TraitMatrixViewComponent, TraitMatrixEditDialog } from './components/trait-matrix-view/trait-matrix-view.component';
import { CompanyProfileDetailComponent, CompanyEditDialog } from './components/company-profile-detail/company-profile-detail.component';
import { RecruiterListComponent } from './components/recruiter-list/recruiter-list.component';
import { AddHRDialogComponent } from './components/add-hrdialog/add-hrdialog.component';
import { TokenDialogComponent } from './components/tokendialog/tokendialog.component';
import { AssociateRegistrationComponent } from './components/associate-registration/associate-registration.component';
import { RegistrationUpdateComponent } from './components/registration-update/registration-update.component';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatInputModule} from '@angular/material/input';
import {MatTabsModule} from '@angular/material/tabs';

@NgModule({
  declarations: [
    AssociateProfileComponent,
    CompanyHomeComponent,
    ProfilePageComponent,
    CredaitInboxComponent,
    InboxDetailComponent,
    ActiveSearchComponent,
    ProfileViewComponent,
    CredentialsViewComponent,
    DreamJobViewComponent,
    FlagsViewComponent,
    TraitMatrixViewComponent,
    CompanyProfileDetailComponent,
    RecruiterListComponent,
    CompanyEditDialog,
    CompanyProfileDetailComponent,
    CredentialsEditDialog,
    CredentialsViewComponent,
    DreamJobViewComponent,
    DreamEditDialog,
    FlagEditDialog,
    FlagsViewComponent,
    ProfileEditDialog,
    ProfileViewComponent,
    TraitMatrixEditDialog,
    AddHRDialogComponent,
    TokenDialogComponent,
    AssociateRegistrationComponent,
    RegistrationUpdateComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    FlexLayoutModule,
    MatDialogModule,
    ApplicationCommonModule,
    ProfileSetupRoutingModule,
    AngularMaterialModule,
    MatInputModule,
    MatSnackBarModule,
    MatTabsModule
  ]
})
export class HomeModule { }
