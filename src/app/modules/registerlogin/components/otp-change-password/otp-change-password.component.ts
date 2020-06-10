import { Component,ViewEncapsulation, ViewContainerRef } from '@angular/core';
import {MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import {MESSAGES, snakBarTimeOut} from "src/app/app.constants";
import {REGEX} from "src/app/data/service/regex.service";
import {MapService} from "src/app/data/service/map.service";
import { UserServices } from 'src/app/data/service/user.services'
//import {TranslateService} from "ng2-translate";
import {MatSnackBar} from "@angular/material/snack-bar";
//import {UIRouter} from "ui-router-ng2";
import {blockCompanyListParam,blockListCompany,CompanyList} from "src/app/data/service/DTOs/user"
import {App} from "src/app/app.common";
import {Utils} from "src/app/utils/Utils";
import {CompanyServices} from "src/app/data/service/company.services";
import {Company} from "src/app/data/service/DTOs/company";
import {Associate} from "src/app/data/service/DTOs/associate";
import {ValidationHelper} from "src/app/utils/validation-helper";
import {ConfirmDialogService} from "src/app/data/service/confirm-dialog.service";
import {CredaitInboxSerivces} from "src/app/data/service/credait-inbox-service";
import {ErrorshowService} from "src/app/data/service/error_show.service";
import { Router } from '@angular/router';
//import {Transition, StateService} from "ui-router-ng2"


@Component({
  selector: 'app-otp-change-password',
  templateUrl: './otp-change-password.component.html',
  styleUrls: ['./otp-change-password.component.scss']
})
export class OtpChangePasswordComponent {

  windowH  = document.documentElement.scrollHeight;

  cPassword:any;
  nPassword:any;
  reCPassword:any;
  isBusy:boolean=false;
  errorMap:any;
  rawCompanyList: Array<Company>;
  rawAssociateList: Array<Associate>;
  totalArrList: Array<any> = [];
  searchForId:string;
  selectedFor:string;
  searchFilter:string;
  rawSearchListData : Array <any>=[];
  blockCompanyListParams = new  blockCompanyListParam();
  blockCompanyList : blockListCompany;
  blockListArr : Array <CompanyList> =[];
  //state: StateService;

  isOTP:boolean=false;
  constructor(public dialog: MatDialog,
              //private trans:Transition,
              public vcr: ViewContainerRef,private router:Router,
              private userServices : UserServices,
              //private translate: TranslateService,
              //private router: UIRouter,
              private companyService: CompanyServices,
              private dialogsService: ConfirmDialogService,
              private credaitInboxServices : CredaitInboxSerivces,
              public ErrorshowService:ErrorshowService,
              private snackBar:MatSnackBar) {
    //translate.use('en');
    this.errorMap = new MapService();
    //this.state = this.trans.router.stateService;
    this.totalArrList.push({ id : App.userId, name: 'Me'});
    // this.selectedFor=App.userId;
    //this.blockList();

  }


  unblock(index) {
    // this.blocks.splice(index,1);
  }

  isClear(){
    this.cPassword=null;
    this.nPassword=null;
    this.reCPassword=null;
  }

  get userId():string{
    return App.userId;
  }

  changePswd(){
    if(this.validatePassword(0)) {
      this.isBusy = true;
      this.userServices.OTPchangePassword(App.userId, this.nPassword).subscribe(
          resp => {
            this.isBusy = false;
            this.snackBar.open(MESSAGES.msg["ALERT37"], null, {duration: snakBarTimeOut});
            this.router.navigate(['home'])
            //this.state.go('app.CredaitHome.profilePage');
            this.isClear();
          },
          error => {
            this.isBusy = false;
            this.ErrorshowService.Showerror(error.status);
          }
      )
    }
  }


  validatePassword(validateCode : number){
    if(validateCode == 0){
      this.errorMap = new MapService();
    }
    if(validateCode == 0 || validateCode == 2) {
      if (this.nPassword == undefined
          || this.nPassword == null
          || this.nPassword == "") {
        this.errorMap.put("rPassword",MESSAGES.msg["ERR37"]);
      }else if(this.cPassword == this.nPassword){
        this.errorMap.put("rPassword", "Your current and existing password are same");
      }
      //   else {
      //     var regexp = new RegExp(REGEX.password);
      //     if (!regexp.test(this.nPassword)) {
      //         this.errorMap.put("rPassword",MESSAGES.msg["ERR51"]);
      //     }else{
      //         this.errorMap.remove("rPassword");
      //     }
      // }
      else{
        if (this.nPassword.length < 8 ) {
          this.errorMap.put("rPassword",MESSAGES.msg["ERR52"]);
        }else{
          this.errorMap.remove("rPassword");
        }
      }
    }
    if (validateCode == 0 || validateCode == 3) {
      if (this.reCPassword == undefined
          || this.reCPassword == null
          || this.reCPassword == "") {
        this.errorMap.put("rNPassword",MESSAGES.msg["ERR38"]);
      } else if(this.reCPassword != this.nPassword){
        this.errorMap.put("rNPassword",MESSAGES.msg["ERR39"]);
      }
      else{
        this.errorMap.remove("rNPassword");
      }
    }
    if(this.errorMap.isEmpty()){
      return true;
    }else{
      return false;
    }
  }
}
