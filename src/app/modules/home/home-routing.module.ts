import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ProfilePageMainComponent } from '../../layout/profile-page-main/profile-page-main.component';
import { ProfilePageComponent } from './page/profile-page/profile-page.component';
import { AssociateProfileComponent } from './page/associate-profile/associate-profile.component';
import { CompanyHomeComponent } from './page/company-home/company-home.component';
import { CredaitInboxComponent } from './page/credait-inbox/credait-inbox.component';
import { InboxDetailComponent } from './page/inbox-detail/inbox-detail.component';
import { ActiveSearchComponent } from './page/active-search/active-search.component';
import { PaymentComponent } from './page/payment/payment.component';
import { PaymentHistoryComponent } from './page/payment-history/payment-history.component';
import { AssociateRegistrationComponent } from './components/associate-registration/associate-registration.component';
import { AssociateProfileSetupComponent } from './components/associate-profile-setup/associate-profile-setup.component';


const routes: Routes = [
  {
    path: '',
    component: ProfilePageComponent
  },
  {
    path: 'associate',
    component: AssociateProfileComponent
  },
  {
    path: 'company',
    component: CompanyHomeComponent
  },
  {
    path: 'inbox',
    component: CredaitInboxComponent
  },
  {
    path: 'inbox-detail',
    component: InboxDetailComponent
  },
  {
    path: 'active-search',
    component: ActiveSearchComponent
  },
  {
    path: 'myPay',
    component: PaymentComponent
  },
  {
    path: 'payHistroy',
    component: PaymentHistoryComponent
  },
  {
    path: 'associateReg',
    component: AssociateRegistrationComponent
  },
  {
    path: 'accProfileSet',
    component: AssociateProfileSetupComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProfileMainRoutingModule { }
