import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegisterLoginRoutingModule } from './registerlogin-routing.module'
import { RegisterComponent } from './page/register/register.component';



@NgModule({
  declarations: [RegisterComponent],
  imports: [
    CommonModule,
    RegisterLoginRoutingModule
  ]
})
export class RegisterloginModule { }
