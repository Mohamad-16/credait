import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SearchCandidateComponent } from './page/search-candidate/search-candidate.component';
import { SearchResultComponent } from './page/search-result/search-result.component';
import { SearchCandidateProfileComponent } from './page/search-candidate-profile/search-candidate-profile.component';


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
    path: 'candidate-profile-blank',
    component: SearchCandidateProfileComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SearchRoutingModule { }
