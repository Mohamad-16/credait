import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RegisterLayoutComponent } from './layout/register-layout/register-layout.component';
import { ContentLayoutComponent } from './layout/content-layout/content-layout.component';
import { ProfilePageMainComponent } from './layout/profile-page-main/profile-page-main.component';
import { SettingComponent } from './modules/settings/components/setting/setting.component';


const routes: Routes = [
  { path: '', redirectTo: '/registerlogin', pathMatch: 'full' },
  {
    path: 'registerlogin',
    component: RegisterLayoutComponent,
    loadChildren: () =>
      import('./modules/registerlogin/registerlogin.module').then(m => m.RegisterloginModule)
  },
  {
    path: 'profile-setup',
    component: ContentLayoutComponent,
    loadChildren: () =>
      import('./modules/profile-setup/profile-setup.module').then(m => m.ProfileSetupModule)
  },
  {
    path: 'home',
    component: ProfilePageMainComponent,
    loadChildren: () =>
      import('./modules/home/home.module').then(m => m.HomeModule)
  },
  {
    path: 'setting',
    component: ContentLayoutComponent,
    loadChildren: () =>
      import('./modules/settings/settings.module').then(m => m.settingModule)
  },
  {
    path: 'search',
    component: ContentLayoutComponent,
    loadChildren: () =>
      import('./modules/search/search.module').then(m => m.SearchModule)
  },
  // Fallback when no prior routes is matched
  { path: '**', redirectTo: '/search', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true ,enableTracing: true })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
