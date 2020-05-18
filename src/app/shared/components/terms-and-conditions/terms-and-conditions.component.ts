import { Component, OnInit } from '@angular/core';
import {App} from "../../../app.common";
import { MatDialogRef } from '@angular/material/dialog';
declare var $:any;

@Component({
  selector: 'app-terms-and-conditions',
  templateUrl: './terms-and-conditions.component.html',
  styleUrls: ['./terms-and-conditions.component.scss']
})
export class TermsAndConditionsComponent implements OnInit {
  isShowNoLogin:boolean;
  isDialog:boolean;
  constructor(public dialogRef:MatDialogRef<any>) {
    if(App.userId == 'undefined' || App.userId == '' || App.userId == null || !App.userId){
      this.isShowNoLogin=true;
    }else if(App.userId) {
      this.isShowNoLogin=false;
    }
    $(window).scrollTop(0);
  }
  back() {
    window.history.back();
  }

  ngOnInit() {
  }

}
