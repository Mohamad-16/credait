import { Component, OnInit } from '@angular/core';
import {MESSAGES, snakBarTimeOut} from "src/app/app.constants";
//import {TranslateService} from "ng2-translate";
import { MatDialogRef} from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
//import {UIRouter, StateService} from "ui-router-ng2";
import {UserServices} from "src/app/data/service/user.services"
import {ErrorshowService} from "src/app/data/service/error_show.service";
import { App } from 'src/app/app.common'


@Component({
  selector: 'app-deactivate-reason-popup',
  templateUrl: './deactivate-reason-popup.component.html',
  styleUrls: ['./deactivate-reason-popup.component.scss']
})
export class DeactivateReasonPopupComponent implements OnInit {


  deactiveAccountReason:string;
  isenableTextArea:boolean = false;
  textcontent:string;
  isBusy:boolean=false;
  isCheck:boolean=false;
  otherReason:string;

  isCheckOtherOption(others){
    // console.log(JSON.stringify(event));
    if(others.length > 0){
      this.isenableTextArea = true;
    }else{
      this.isenableTextArea = false;
      this.textcontent = '';
    }
    
  }

  isCheckTrue(){
    this.isenableTextArea=false;
  }

  constructor(  private userService : UserServices,
                //private stateService: StateService,
                private snackBar:MatSnackBar,
                public dialogRef: MatDialogRef<DeactivateReasonPopupComponent>,
                //private translate: TranslateService,
                public ErrorshowService:ErrorshowService,
                //private router: UIRouter
                ) { }

  ngOnInit() {
  }


  deactiveAccount(){
      this.isBusy=true;
      var reason = '';
      if(this.deactiveAccountReason != "Others"){
        reason = this.deactiveAccountReason;
      }else if(this.deactiveAccountReason == "Others" && this.textcontent){
        reason = this.textcontent;
      }else if(this.deactiveAccountReason == "Others" && !this.textcontent){
        this.snackBar.open( MESSAGES.msg.ERR49, null,  { duration: snakBarTimeOut });
        return;
      }
      this.userService.deactiveAccount(reason).subscribe(
          (resp:any) =>{
            this.isBusy=false;
            this.dialogRef.close(resp);
            this.snackBar.open( resp.message, null,  { duration: snakBarTimeOut });
            localStorage.clear();
              // App.authToken = '';
              // App.userId = 'undefined';
              // App.isProfileSetup='undefined';
              //this.stateService.go('login.Home');
          },
          error =>{
            this.isBusy=false;
              this.ErrorshowService.Showerror(error.status);
          }
      )
  }

}
