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
//import {DeactivateReasonPopupComponent} from "../deactivate-reason-popup/deactivate-reason-popup.component";
import {App} from "src/app/app.common";
import {Utils} from "src/app/utils/Utils";
import {CompanyServices} from "src/app/data/service/company.services";
import {Company} from "src/app/data/service/DTOs/company";
import {Associate} from "src/app/data/service/DTOs/associate";
import {ValidationHelper} from "src/app/utils/validation-helper";
import {ConfirmDialogService} from "src/app/data/service/confirm-dialog.service";
import {CredaitInboxSerivces} from "src/app/data/service/credait-inbox-service";
import {ErrorshowService} from "src/app/data/service/error_show.service";
import {userInfo} from "os";
import { DeactivateReasonPopupComponent } from '../deactivate-reason-popup/deactivate-reason-popup.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-setting',
  templateUrl: './setting.component.html',
  // styleUrls: ['./setting.component.scss','../../../assets/bootstrap/bootstrap.css', '../../../assets/base/wave3.scss'],
  styleUrls: ['./setting.component.scss'],

})
export class SettingComponent{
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
  //blockCompanyList : blockListCompany;
  blockCompanyList:any;
  blockListArr : Array <CompanyList> =[];
  isOTP:boolean=false;
  blockedListName:Array<string>;
  constructor(public dialog: MatDialog,
              public vcr: ViewContainerRef,
              public dialogRef: MatDialogRef<DeactivateReasonPopupComponent>,
              private userServices : UserServices,
              //private translate: TranslateService,s
              //private router: UIRouter,
              private router:Router,
              private companyService: CompanyServices,
              private dialogsService: ConfirmDialogService,
              private credaitInboxServices : CredaitInboxSerivces,
              public ErrorshowService:ErrorshowService,
              private snackBar:MatSnackBar) {
                  //translate.use('en');
                  this.errorMap = new MapService();
                  this.totalArrList.push({ id : App.userId, name: 'Me'});
                  this.getAssociateAndCompany();
                  // this.selectedFor=App.userId;
                  //this.blockList();
    if(App.isOTPSignin == 'true'){
      this.isOTP=true;
    }else {
      this.isOTP=false;
    }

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
      this.userServices.changePassword(this.cPassword, this.nPassword).subscribe(
          (resp:any) => {
            this.isBusy = false;
            this.snackBar.open(resp.message, null, {duration: snakBarTimeOut});
            this.isClear();
          },
          error => {
            this.isBusy = false;
            this.ErrorshowService.Showerror(error.status);
          }
      )
    }
  }

  getAssociateAndCompany(){
    this.companyService.listAssociateAndCompany().subscribe(
        resp => {
          this.rawCompanyList = resp.companyList;
          this.rawAssociateList = resp.associateList;
          this.getSearchForList();
          this.isBusy = false;
        },
        error => {
          this.isBusy = false;
          this.ErrorshowService.Showerror(error.status);
        }
    );
  }


  getSearchForList(){
    //this.totalArrList = [];
    // if(this.rawCompanyList && (0 < this.rawCompanyList.length)){
    //   this.rawCompanyList.forEach( comp => {
    //     return  this.totalArrList.push( { id: comp.id, name: comp.companyName, category: 'COMPANY'});
    //   });
    // }
    if(this.rawAssociateList && 0 < this.rawAssociateList.length){
      this.rawAssociateList.forEach( ass => {
        return  this.totalArrList.push( { id: ass.id, name: this.getAssociateName(ass.name), category: 'ASSOCIATE'});
      });
    }
    // this.rawSearchListData=this.totalArrList;
  }

  getAssociateName(name: any){
    return name.firstName +' '+ name.lastName;
  }

    getBlockdListName():any{
        return this.blockListArr.map( ass => ass.companyName ? ass.companyName:  ass.name.firstName + ' '+ ass.name.lastName);
    }

    OnClosed(){
    if(this.searchForId){
      if(this.searchForId == App.userId){
        this.selectedFor = App.userId;
      }else {
        let selectedObj = this.totalArrList.find( item => item.id == this.searchForId);
          this.selectedFor = selectedObj.id;
      }
      this.blockList();
    }
  }


  filterSearchList(){
    if(ValidationHelper.isNullOrEmpty(this.searchFilter)){
      this.blockListArr = JSON.parse(JSON.stringify(this.rawSearchListData));
      return;
    }
    let searchResults : Array <CompanyList>=[];
    if(this.searchFilter){
      searchResults = this.rawSearchListData.filter(CompanyList => this.getFullName(CompanyList).toLowerCase().includes(this.searchFilter.toLowerCase()));
      console.log("search text",this.searchFilter,searchResults);
    }
    this.blockListArr = searchResults;
  }


    getFullName(user : CompanyList): string{
        if(user && user.name){
            return user.name.firstName +' '+ user.name.lastName;
        }else{
            return;
        }
    }

  openDialog2(): void {
    const config = new MatDialogConfig();
    config.viewContainerRef = this.vcr;
    this.dialogRef = this.dialog.open(DeactivateReasonPopupComponent, config);
    this.dialogRef.afterClosed().subscribe(
        resp => {
          if(resp){
            //this.router.stateService.go('login.Home');
          }
          this.dialogRef = null;
        }
    )



  }

  blockList(){
    this.isBusy = true;
    this.blockCompanyListParams.userId=this.selectedFor;
    Utils.cleanObject(this.blockCompanyListParams);
    this.userServices.blockList(this.blockCompanyListParams).subscribe(
        resp => {
          this.blockCompanyList = resp;
          this.blockListArr=this.blockCompanyList.companyList;
          this.blockedListName = this.getBlockdListName()
          this.rawSearchListData = this.blockListArr;
          this.isBusy = false;
        },
        error => {
          this.isBusy = false;
          this.ErrorshowService.Showerror(error.status);
        }
    )
  }

  unblockList(blockList,index) {
    this.dialogsService
        .confirm('Block Request', 'Do you want to unblock the company/user?', this.vcr)
        .subscribe(res => {
          if(res){
            this.isBusy=true;
            let companyId = blockList.id;
            let blockStatus = false;
            this.credaitInboxServices.blockRequest(this.selectedFor,companyId,blockStatus).subscribe(
                resp=> {
                  this.blockListArr.splice(index,1);
                  this.snackBar.open(MESSAGES.msg["ALERT34"], null, {duration: snakBarTimeOut});
                  this.isBusy=false;
                },
                error => {
                  this.isBusy = false;
                  this.ErrorshowService.Showerror(error.status);
                }
            )
          }
          else {
          }
        })
  }


  validatePassword(validateCode : number){
    if(validateCode == 0){
      this.errorMap = new MapService();
    }
    if (validateCode == 0 || validateCode == 1) {
      if (this.cPassword == undefined
          || this.cPassword == null
          || this.cPassword == "") {
        this.errorMap.put("cPassword",MESSAGES.msg["ERR36"]);
      }
      // else{
      //     var regexp = new RegExp(REGEX.password);
      //     if (!regexp.test(this.cPassword)) {
      //         this.errorMap.put("cPassword",MESSAGES.msg["ERR51"]);
      //     }else{
      //         this.errorMap.remove("cPassword");
      //     }
      // }
      else{
          if (this.cPassword.length < 8 ) {
              this.errorMap.put("cPassword",MESSAGES.msg["ERR52"]);
          }else{
              this.errorMap.remove("cPassword");
          }
      }
    }
    if (validateCode == 0 || validateCode == 2) {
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
  goBack(){
    this.router.navigate(['/home']);
  }
}

