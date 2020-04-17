import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegisterLoginRoutingModule } from './registerlogin-routing.module'
import { RegisterComponent } from './page/register/register.component';
import { ProfilesetupComponent } from './page/profilesetup/profilesetup.component';



@NgModule({
  declarations: [RegisterComponent, ProfilesetupComponent],
  imports: [
    CommonModule,
    RegisterLoginRoutingModule
  ]
})
export class RegisterloginModule { }
