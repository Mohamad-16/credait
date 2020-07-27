import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PfilterComponent } from './components/pfilter/pfilter.component';


const routes: Routes = [
  {
    path: '',
    component: PfilterComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TestRoutingModule { }
// export const SearchRoutingModule = RouterModule.forChild(routes);
