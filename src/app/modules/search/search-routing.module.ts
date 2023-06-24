import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SearchCandidateComponent } from './page/search-candidate/search-candidate.component';
import { SearchResultComponent } from './page/search-result/search-result.component';
import { SearchCandidateProfileComponent } from './page/search-candidate-profile/search-candidate-profile.component';
import { PaymentComponent } from '../home/page/payment/payment.component';


const routes: Routes = [
  {
    path: '',
    component: SearchCandidateComponent
  },
  {
    path: 'result',
    component: SearchResultComponent
  },
  {
    path: 'candidate-profile',
    component: SearchCandidateProfileComponent
  },
  {
    path:'myPay',
    component:PaymentComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SearchRoutingModule { }
// export const SearchRoutingModule = RouterModule.forChild(routes);
