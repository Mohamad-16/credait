import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RegisterLayoutComponent } from './layout/register-layout/register-layout.component';


const routes: Routes = [
  { path: '', redirectTo: '/registerlogin', pathMatch: 'full' },
  {
    path: 'registerlogin',
    component: RegisterLayoutComponent,
    loadChildren: () =>
      import('./modules/registerlogin/registerlogin.module').then(m => m.RegisterloginModule)
  },
  // Fallback when no prior routes is matched
  { path: '**', redirectTo: '/registerlogin', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
