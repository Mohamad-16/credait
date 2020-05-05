import { Component, OnInit, ViewContainerRef, Input, Output, EventEmitter } from '@angular/core';
import { MapService } from 'src/app/data/service/map.service';
import { UserServices } from 'src/app/data/service/user.services';
import { AssociateServices } from 'src/app/data/service/associate.services';

//import {TranslateService} from 'ng2-translate';
//import {DateModel, DatePickerOptions} from "ng2-datepicker/src/components/ng2-datepicker.component";
import {MatDialog, MatDialogConfig, MatDialogRef} from '@angular/material/dialog';
import {MatSnackBar} from '@angular/material/snack-bar';
//import {Transition, StateService, UIRouter} from "ui-router-ng2"
//import { Observable } from 'rxjs/Observable';

 import {REGEX} from "src/app/data/service/regex.service";
 import { Associate, AssociateProfile } from 'src/app/data/service/DTOs/associate'
 import { App } from 'src/app/app.common'
 import { ValidationHelper } from 'src/app/utils/validation-helper'
 import {CountryCodeService} from 'src/app/data/service/country-code.service'
 import {Constants, MESSAGES, snakBarTimeOut} from 'src/app/app.constants'
 import {Utils} from "src/app/utils/Utils";
 import {ErrorshowService} from "src/app/data/service/error_show.service";
import { environment } from 'src/environments/environment';

declare var $:any;
// declare var Digits:any;

@Component({
  selector: 'app-mobile-otp',
  template:
      `
        
      <div class="fp-one" ><!--[hidden]="EditmblNo==false"-->
      <form action="">
        <div class="fp-title">
          <span>
                Thank you! To proceed further...
          </span>
        </div>
        <div class="mbl-subtitle">
          <p>Please enter the 6-digit One Time Password (OTP) sent to your mobile phone
            <span >{{mobileNumber}}
                
            </span>
          </p>
        </div>

        <mat-form-field class="example-full-width">
        <input matInput placeholder="Enter OTP" name="mobileOTP" [(ngModel)]="otp" (blur)="validateOTP(1)">
      </mat-form-field>

      <!-- <md-input placeholder="Enter OTP" name="mobileOTP" [(ngModel)]="otp" (blur)="validateOTP(1)" >
         <mat-hint align="start" *ngIf="errorMap.get('otpMsg')!=null">{{errorMap.get('otpMsg')|translate}}</mat-hint> 
        </md-input> -->
        <br>
        <button md-raised-button color="primary" type="submit" (click)="checkOtp()">
          Submit
        </button>
        <br>
      </form>
      <div class="fp-footer1">
        <div class="block1" (click)="resendOtp()">
        <a>Resend Code</a>
        </div>
      </div>
      </div> 

      <!--digits implementation -->
      <!--
      <div class="fp-one">
          <form action="">
              <div class="fp-title">
      <span>
            Thank you! To proceed further...
      </span>
              </div>
              <div class="digit-container">
              </div>
          </form>
      </div>
      -->
    <!--<app-progress-spinner [spinnerStatus]="isBusy"></app-progress-spinner>-->
      
`,
  styleUrls: ['./associate-registration.component.scss']

})
export class AssociateMobileOtpComponent {
  @Input() mobileNumber: string;
  @Input() otpNumber: string;
  otp: string;
  errStatusCode:any;
  credentials:string;
  isBusy: boolean = false;
  errorMap:MapService;

  constructor(public dialogRef: MatDialogRef<AssociateMobileOtpComponent>,
              // public ErrorshowService:ErrorshowService,
              private userService: UserServices,
              private associateService: AssociateServices,
              private snackBar : MatSnackBar, public _errorMap:MapService ) {
                this.errorMap = _errorMap;
  }


  // ngOnInit(){
    // this.verifyDigit(function(flag){
    // });
  // }

  // verifyDigit(callback){
  //   var self = this;
  //   var embedOpt = { "container" : ".digit-container", "phoneNumber":"","theme":{}};
  //   embedOpt.phoneNumber = this.mobileNumber;
  //   embedOpt.theme =  {label: '#3db54a'};
  //   Digits.embed(embedOpt).done(function (loginResponse) {
  //     var oAuthHeaders = loginResponse.oauth_echo_headers;
  //     var verifyData = {
  //       credentials: oAuthHeaders['X-Verify-Credentials-Authorization'],
  //       apiUrl: oAuthHeaders['X-Auth-Service-Provider'],
  //       id:App.newAssociateId,
  //       mobNo:embedOpt.phoneNumber
  //     };
  //     // console.log("mob no",verifyData);
  //     $.ajax({
  //       type: 'POST',
  //       url: Constants.baseUrl()+'/user/associate_verify_digits',
  //       data: verifyData,
  //       success: function(res){
  //         // self.isBusy = false;
  //         self.dialogRef.close(true);
  //         //callback(true);
  //       },
  //       error : function(err){
  //         self.ErrorshowService.Showerror(err.status);
  //         if(err.status == 410){
  //           self.dialogRef.close('isNumExits');
  //         }
  //       }
  //     });
  //   })
  //   .fail(function(err){
  //     // self.isBusy = false;
  //     self.errStatusCode=err.status;
  //     self.dialogRef.close(false);
  //     self.ErrorshowService.Showerror(err.status);
  //   });
  // }

  checkOtp() {
    if (ValidationHelper.isNullOrEmpty(this.otp) || (ValidationHelper.isNullOrEmpty(this.mobileNumber))) {
      return;
    }
    // this.isBusy = true;
    // this.associateService.associateVerifyOtp(this.mobileNumber, this.otp, this. "ASSOCIATE").subscribe(
    //   (result) => {
    //     this.isBusy = false;
    //     this.dialogRef.close(true);
    //   },
    //   (error) => {
    //     this.isBusy = false;
    //     this.snackBar.open(MESSAGES.msg.ERR15, null,  { duration:  snakBarTimeOut });
    //   }
    // );
  }
  
  resendOtp() {
    if (ValidationHelper.isNullOrEmpty(this.mobileNumber)) {
      return;
    }
    this.isBusy = true;
    this.userService.resendOtp(this.mobileNumber, environment.osType).subscribe(
      (result) => {
        this.isBusy = false;
        this.snackBar.open(MESSAGES.msg.ERR49, null, {duration : snakBarTimeOut})
      },
      (error) => {
        this.isBusy = false;
        this.snackBar.open(MESSAGES.msg.ERR15, null,  { duration:  snakBarTimeOut });
      }
    );
  }

  validateOTP(validateCode:number) {
    // if (validateCode == 0){
    //   this.errorMap = new MapService();
    // }
    // if (validateCode == 0 || validateCode == 1) {
    //   if (this.otp == undefined
    //       || this.otp == null
    //       || this.otp == "") {
    //     this.errorMap.put("otpMsg",MESSAGES.msg["ERR62"]);
    //   }else{
    //     if(this.errStatusCode == 411){
    //       this.errorMap.put("otpMsg",MESSAGES.msg["ERR63"]);
    //     }
    //     else {
    //       this.errorMap.remove("otpMsg");
    //     }
    //   }
    // }
  
    // if(this.errorMap.isEmpty()){
    //   return true;
    // }else{
    //   return false;
    // }
  }
  
  edit(){
    this.isBusy = true;
    this.associateService.deleteAssociate(App.newAssociateId).subscribe(
      resp => {
        this.isBusy = false;
        this.dialogRef.close();
      },
      err => {
        this.isBusy = false;
        this.snackBar.open(MESSAGES.msg.ERR15, null,  { duration:  snakBarTimeOut });
      }
    );
  }

}

@Component({
  selector: 'app-associate-registration',
  templateUrl: './associate-registration.component.html',
  styleUrls: ['./associate-registration.component.scss'],
  entryComponents:[AssociateMobileOtpComponent]
})
export class AssociateRegistrationComponent implements OnInit {

  isChangeMobileNo:boolean;
  isShowVCode:boolean=false;
  @Input()
  isEdit: boolean = false;
  @Output()
  onUpdate  = new EventEmitter();
  @Input()
  public associate: Associate;
  selectedDay: any;
  selectedMonth: any;
  selectedYear: any;
  public isCorrect;
  dialogRef: MatDialogRef<AssociateMobileOtpComponent>;
  lastResult: string;
 // state: StateService;
  errorMap:any;
  errStatusCode:any;
  allCountries:any;
  userDetail: AssociateProfile;
  relations: Array<string> = ["Family","Friend","Other"];
  isBusy : boolean = false;
  otp:string = "123456";
  mobileNumber:string;
  isShowVCodeBtn:boolean=true;
  @Output()
  onCloseAss = new EventEmitter();
  @Input() isShowAssociateDetach:boolean=false;

  canShowVerificationCode: boolean = false;
  canEnableVerifyBtn: boolean = false;
  otpNumber: string;


    //date: DateModel;
    //options: DatePickerOptions;


  constructor(public dialog: MatDialog,
              public ErrorshowService:ErrorshowService,
              private userService:UserServices,
              //state: StateService,
              private snackBar:MatSnackBar,
              public vcr: ViewContainerRef,
              private countryCode:CountryCodeService,
              private associateService: AssociateServices,
              //private translate: TranslateService
              ) {
    //translate.use('en');
    this.errorMap = new MapService();
    //this.state = state;
    this.associate = new Associate();
    $("#phone").intlTelInput("setCountry", this.associate.cCode);
     // this.options = new DatePickerOptions();
  }

  backupMobileNumber: string;

  ngOnInit() {
    this.getCountryCode();

    //on back press in browser
    // var self=this;
    // $(window).on('popstate', function(event) {
    //   var state = event.originalEvent.state;
    //   if (state !== null) {
    //     //load content with ajax
    //     self.dialogRef.close();
    //     self.dialogRef = null;
    //   }
      
    // });

    var input = $("#phone");

    input.intlTelInput({
      initialCountry: "auto",
      autoHideDialCode: false,
      separateDialCode: true,
      formatOnDisplay: true,
      nationalMode: false,
      allowDropdown: true,
      placeholderNumberType: "MOBILE",
      geoIpLookup: function(callback) {
        $.get("https://ipinfo.io", function() {}, "jsonp").always(function(resp) {
          var countryCode = (resp && resp.country) ? resp.country : "";
          callback(countryCode);
        });
      },
    });

  }

  onCloseAs(){
    this.onCloseAss.emit();
  }

  changeNo(){
    if(this.isEdit){
      var input = $("#phone");

      var iniCode =input.intlTelInput("getSelectedCountryData");

      let localCCode=JSON.parse(JSON.stringify(iniCode));

      this.associate.cCode=localCCode.iso2;

      if(this.backupMobileNumber == this.associate.cCode+this.associate.cntNo){
        this.isChangeMobileNo = false;
      }else{
        this.isChangeMobileNo=true;
      }
    }
  }

  changeMobileNum(){
    var input = $("#phone");

    var iniCode =input.intlTelInput("getSelectedCountryData");

    let localCCode=JSON.parse(JSON.stringify(iniCode));

    this.associate.cCode=localCCode.iso2;
    if(localCCode){
      this.associate.mbNo = '+' + localCCode.dialCode + this.associate.cntNo;
    }
    this.associateService.changeMobileNo(this.associate.id,this.associate.mbNo).subscribe(
        resp =>{
          this.canShowVerificationCode=true;
          // this.verifyOtp();
          this.isBusy=false;
        },
        error =>{
          this.isBusy=false;
          this.ErrorshowService.Showerror(error.status);
        }
    )

    if(this.associate.cntNo){
      this.backupMobileNumber = this.associate.mbNo;
    }
  }
  getCountryCode() {
    this.allCountries = this.countryCode.countryCodeList();
  }

  onKeyOtp(){
    if(this.otpNumber){
      this.canEnableVerifyBtn=false;
    }
  }

  registerAssociate() {
    if(this.validateassociateRegister(0)) {
      this.isBusy = true;

      var input = $("#phone");

      var iniCode =input.intlTelInput("getSelectedCountryData");

      let localCCode=JSON.parse(JSON.stringify(iniCode));

      this.associate.cCode=localCCode.iso2;
      if(localCCode){
        let mobileNo = '+' + localCCode.dialCode + this.associate.cntNo;
        if(this.associate.cntNo == 'undefined' || this.associate.cntNo == '' || this.associate.cntNo == null){
          this.associate.mbNo = '';
          this.associate.cCode = '';
        }else {
          this.associate.mbNo=mobileNo;
        }
      }
      
      if (this.associate.relation == "Friends") {
        this.associate.group = "FRIENDS";
      } else if (this.associate.relation == 'Others') {
        this.associate.group = "OTHERS"
      } else {
        this.associate.group = "FAMILY";
      }
      Utils.cleanObject(this.associate);
      this.associateService.addAssociate(this.associate).subscribe(
          (res) => {
            if(res.code == 406){
              this.snackBar.open(res.message, null,  { duration: snakBarTimeOut });
              this.isBusy = false;
            }else {
              App.newAssociateId = res.id;
              if(this.associate.mbNo){
                // this.openOtpDialog();
                //Due to Elastic search delay we need to wait some time before go to associate profile setup.                
                let context = this;
                // setTimeout(function() {
                  context.verifyAssociateOtp();
                // }, 4000);
              }else {
                var context = this;
                //Due to Elastic search delay we need to wait some time before go to associate profile setup.
                // setTimeout(()=>{
                  context.isBusy = false;
                  //context.state.go('app.CredaitHome.associateprofilesetup');                  
                // }, 4000);
              }
            }
          },
          (error) => {
            this.isBusy = false;
            this.ErrorshowService.Showerror(error.status);
          });
    }
  }

  verifyAssociateOtp(){

    var otpString = '';
    if(this.isEdit){
      otpString = this.otpNumber;
    }else{
      otpString = this.otp;
    }
    if (ValidationHelper.isNullOrEmpty(otpString) || (ValidationHelper.isNullOrEmpty(this.associate.mbNo))) {
      return;
    }
    this.isBusy = true;
    this.associateService.associateVerifyOtp(this.associate.mbNo, otpString, this.associate.cCode, this.associate.cntNo, "ASSOCIATE").subscribe(
      (result) => {
        if(this.isEdit){
          this.isChangeMobileNo=false;
          this.canShowVerificationCode = false;
          this.canEnableVerifyBtn = false;
          this.onUpdate.emit();
          this.isBusy = false;
        }else{
          //this.state.go('app.CredaitHome.associateprofilesetup');   
          this.isBusy = false;
        }
      },
      (error) => {
        this.isBusy = false;
        this.snackBar.open(MESSAGES.msg.ERR60, null,  { duration:  snakBarTimeOut });
      }
    );
  }

  isAlphabet(event){
    let e = <KeyboardEvent> event;
    if(e.keyCode == 86 && e.ctrlKey === true || e.keyCode == 161){
      var regexp = new RegExp('^[0-9]+$');
      if(regexp.test(this.associate.cntNo)){
        return;
      }else {
        this.associate.cntNo = '';
      }
    }
  }


  updateAssociate(){
    if(this.validateassociateRegister(0)) {
      var input = $("#phone");

      var iniCode =input.intlTelInput("getSelectedCountryData");

      let localCCode=JSON.parse(JSON.stringify(iniCode));

      this.associate.cCode=localCCode.iso2;

      if(localCCode){
        this.associate.mbNo = '+' + localCCode.dialCode  + this.associate.cntNo;
      }
      
      if (this.associate.relation == "Friends") {
        this.associate.group = "FRIENDS";
      } else if (this.associate.relation == 'Others') {
        this.associate.group = "OTHERS"
      } else {
        this.associate.group = "FAMILY";
      }

      this.isBusy=true;
      let associate: Associate = Utils.cleanObject<Associate>(JSON.parse(JSON.stringify(this.associate)));
      
      this.associateService.updateAssociateProfile(associate).subscribe(
          (res) => {
            this.onUpdate.emit(true);
            this.isBusy = false;     
          },
          (error) => {
            this.isBusy = false;
            this.ErrorshowService.Showerror(error.status);
          });
    }
  }

  // isTypeotp(){
  //   if(this.otp){
  //     this.isShowVCodeBtn=false;
  //   }
  // }

  // checkAsOtp(){
  //   if(!ValidationHelper.isNullOrEmpty(this.otp)){
  //     this.isBusy = true;
  //     this.associateService.associateVerifyOtp(this.associate.mbNo, this.otpNumber, this.associate.cCode, this.associate.cntNo, "ASSOCIATE").subscribe(
  //         (result) => {
  //           this.isChangeMobileNo=false;
  //           this.canShowVerificationCode = false;
  //           this.canEnableVerifyBtn = false;
  //           this.isBusy = false;
  //         },
  //         (error) => {
  //           this.isBusy = false;
  //           this.snackBar.open(MESSAGES.msg.ERR47, null,  { duration:  snakBarTimeOut });
  //         }
  //     );
  //   }
  // }

  // verifyAssociateOtp(){
  //   this.isShowVCode=true;
  //   var input = $("#phone");

  //   var iniCode =input.intlTelInput("getSelectedCountryData");

  //   let localCCode=JSON.parse(JSON.stringify(iniCode));

  //   this.associate.cCode=localCCode.iso2;

  //   if(localCCode){
  //     this.associate.mbNo = '+' + localCCode.dialCode  + this.associate.cntNo;
  //   }

  //   // console.log("mob no",this.associate.mbNo);
  //   var self = this;
  //   var embedOpt = { "container" : ".VCode", "phoneNumber":"","theme":{}};
  //   embedOpt.phoneNumber = self.associate.mbNo;
  //   embedOpt.theme =  {label: '#3db54a'};
  //   Digits.embed(embedOpt).done(function (loginResponse) {
  //     var oAuthHeaders = loginResponse.oauth_echo_headers;
  //     var verifyData = {
  //       credentials: oAuthHeaders['X-Verify-Credentials-Authorization'],
  //       apiUrl: oAuthHeaders['X-Auth-Service-Provider'],
  //       associateId:App.currentAssociateId,
  //       mobNo:self.associate.mbNo,
  //     };


  //     // console.log("verify daya json",verifyData);
  //     $.ajax({
  //       type: 'POST',
  //       headers :{
  //         "Authorization" : App.authToken
  //       },
  //       url: Constants.baseUrl()+'/account/associate/change_mobile_no',
  //       data: verifyData,
  //       success: function(res){
  //         // console.log("ass verify",res);
  //         let splitMbl = res.mobileNo.substring(3);
  //         console.log(splitMbl,res.mobileNo);
  //         self.associate.cntNo = splitMbl;
  //         self.associate.mbNo = res.mobileNo;
  //         // this.isBusy = false;
  //         self.isChangeMobileNo = false;
  //         self.isShowVCode = false;
  //       },
  //       error : function (err) {
  //         // self.isBusy = false;
  //         self.ErrorshowService.Showerror(err.status);
  //         if(err.status == 410){
  //           self.isShowVCode=false;
  //         }
  //       }
  //     });
  //   })
  //       .fail(function(err){

  //       });
  // }



  validateassociateRegister(validateCode:number) {
    if (validateCode == 0){
      this.errorMap = new MapService();
    }
    if (validateCode == 0 || validateCode == 1) {
      if (this.associate.relation == undefined
          || this.associate.relation == null
          || this.associate.relation== "") {
        this.errorMap.put("relation",MESSAGES.msg["ERR15"]);
      }else{
        this.errorMap.remove("relation");
      }
    }
    if (validateCode == 0 || validateCode == 2) {
      if (this.associate.name == undefined ||
          this.associate.name ==null||
          this.associate.name.firstName== undefined
          || this.associate.name.firstName == null
          || this.associate.name.firstName== "") {
        this.errorMap.put("fName",MESSAGES.msg["ERR5"]);
      }else{
        this.errorMap.remove("fName");
      }
    }
    if (validateCode == 0 || validateCode == 3) {
      if (this.associate.name == undefined ||
          this.associate.name ==null||
          this.associate.name.lastName == undefined
          || this.associate.name.lastName == null
          || this.associate.name.lastName == "") {
        this.errorMap.put("lName",MESSAGES.msg["ERR6"]);
      }else{
        this.errorMap.remove("lName");
      }
    }

    if (validateCode == 0 ) {  //|| validateCode == 6 || validateCode == 7 || validateCode == 8
      if (!this.associate.dob){
        this.errorMap.put("dob",MESSAGES.msg["ERR9"]);
      }else{
        this.errorMap.remove("dob");
      }
    }

    // if (validateCode == 0 || validateCode == 4) {
    //   if (this.associate.emailId == undefined
    //       || this.associate.emailId == null
    //       || this.associate.emailId == "") {
    //     this.errorMap.put("email",MESSAGES.msg["ERR2"]);
    //   }
    //   else{
    //     if(this.associate.emailId){
    //       var regexp = new RegExp(REGEX.email);
    //       if (!regexp.test(this.associate.emailId)) {
    //         this.errorMap.put("email",MESSAGES.msg["ERR3"]);
    //       }else{
    //         this.errorMap.remove("email");
    //       }
    //     }
    //     else{
    //       this.errorMap.remove("email");
    //     }
    //   }
    // }


    if (validateCode == 0 || validateCode == 9) {
      if (this.associate.gender == undefined
          || this.associate.gender == null
          || this.associate.gender== "") {
        this.errorMap.put("gender",MESSAGES.msg["ERR10"]);
      }
      else{
        this.errorMap.remove("gender");
      }
    }

    if(this.errorMap.isEmpty()){
      return true;
    }else{
      return false;
    }
  }

  isChangeGender(event){
    if(event.value){
      this.errorMap.remove("gender");
    }else {
      this.errorMap.put("gender",MESSAGES.msg["ERR10"]);
    }
  }
  
  backKeyHandler(event){
    // var state = event.originalEvent.state;
    // if (state !== null) {
      this.dialogRef.close();
      this.dialogRef = null
    // }
  }

  openOtpDialog() {
    let config = new MatDialogConfig();
    config.viewContainerRef = this.vcr;
    // config.disableClose = true;
    //Browser back key handled
    var self=this;
    // $(window).on('popstate', self.backKeyHandler);
    $(window).on('popstate', function () {
      self.dialogRef.close();
      self.dialogRef = null;
    });
    this.dialogRef = this.dialog.open( AssociateMobileOtpComponent, config);
    this.dialogRef.componentInstance.mobileNumber = this.associate.mbNo;
    this.dialogRef.afterClosed().subscribe(result => {
      $(window).off('popstate', self.backKeyHandler);
      this.lastResult = result;
      this.dialogRef = null;
      //this.state.go('app.CredaitHome.associateProfile')

      // if (this.lastResult) {
      //   this.state.go('app.CredaitHome.associateprofilesetup');
      // }else if(result == 'isNumExits'){
      //   this.openOtpDialog();
      // }else {
      //   this.isBusy = true;
      //   this.associateService.deleteAssociate(App.newAssociateId).subscribe(
      //       resp => {
      //         this.isBusy = false;
      //         this.dialogRef.close();
      //       },
      //       err => {
      //         this.isBusy = false;
      //         this.snackBar.open(MESSAGES.msg.ERR47, null,  { duration:  snakBarTimeOut });
      //       }
      //   );
      // }
    });
  }

  onDateSelect(selectedDate: string){
    this.associate.dob = selectedDate;
    if (this.associate.dob == undefined
        || this.associate.dob == null
        || this.associate.dob== ""){
      this.errorMap.put("dob",MESSAGES.msg["ERR9"]);
    }else{
      this.errorMap.remove("dob");
    }
  }
}
