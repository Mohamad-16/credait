import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { FlexLayoutModule } from '@angular/flex-layout';
import { ApplicationCommonModule } from '../application-common/application-common.module';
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
import { AssociateRegistrationComponent, AssociateMobileOtpComponent } from './components/associate-registration/associate-registration.component';
import { RegistrationUpdateComponent } from './components/registration-update/registration-update.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ProfileMainRoutingModule } from './home-routing.module';
import { observableServices } from 'src/app/data/service/observables.services';
import { SearchServices } from 'src/app/data/service/search.services';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatInputModule } from '@angular/material/input';
import { PaymentComponent } from './page/payment/payment.component';
import { PagerService } from 'src/app/data/service/pagination.service';
import { PaymentHistoryComponent } from './page/payment-history/payment-history.component';
import { AssociateProfileSetupComponent } from './components/associate-profile-setup/associate-profile-setup.component';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
// import { NgxMatIntlTelInputModule } from 'ngx-mat-intl-tel-input'
import { IntlTelInputNgModule } from 'intl-tel-input-ng'

@NgModule({
  declarations: [
    AssociateProfileComponent, PaymentComponent, PaymentHistoryComponent, AssociateProfileSetupComponent,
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
    AssociateMobileOtpComponent,
    RegistrationUpdateComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    FlexLayoutModule,
    ApplicationCommonModule,
    ProfileMainRoutingModule,
    AngularMaterialModule,
    FormsModule,
    ReactiveFormsModule,
    MatCheckboxModule,
    MatInputModule,
    MatDialogModule,
    // NgxMatIntlTelInputModule
    IntlTelInputNgModule.forRoot()
  ],
  providers: [observableServices, SearchServices, PagerService, {
    provide: MatDialogRef,
    useValue: {}
  },]
})
export class HomeModule { }
