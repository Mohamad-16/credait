import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AngularMaterialModule } from 'src/app/material.module';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRippleModule } from '@angular/material/core';

import { TestRoutingModule } from './test.routings';
import { PfilterComponent } from './components/pfilter/pfilter.component';



@NgModule({
  declarations: [PfilterComponent],
  imports: [
    CommonModule, AngularMaterialModule, FlexLayoutModule,MatFormFieldModule, MatInputModule, MatRippleModule,
    TestRoutingModule
  ]
})
export class TestModule { }
