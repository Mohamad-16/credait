import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
//import {TranslateService} from 'ng2-translate';
import {MatSnackBar} from '@angular/material/snack-bar';
//import {UIRouter} from "ui-router-ng2";

import { UserProfile } from 'src/app/data/service/DTOs/profile';
import { UserServices } from 'src/app/data/service/user.services';
import { MapService } from 'src/app/data/service/map.service';
import { CountryCodeService } from 'src/app/data/service/country-code.service';

import {Constants, MESSAGES, snakBarTimeOut} from "src/app/app.constants";

 import {REGEX} from "src/app/data/service/regex.service";
 import {ValidationHelper } from 'src/app/utils/validation-helper'
 import {Utils} from "src/app/utils/Utils";
 import {ErrorshowService} from "src/app/data/service/error_show.service";
 import {App} from "src/app/app.common";

declare var $: any;
declare var Digits:any;


@Component({
  selector: 'app-registration-update',
  templateUrl: './registration-update.component.html',
  styleUrls: ['./registration-update.component.scss']
})
export class RegistrationUpdateComponent implements OnInit {

  selectedCountry:any;
  errorMap:any;
  errStatusCode:any;
  allCountries:any;
  cCodeJson:any;
  isMobileNumDisable:boolean = false;
  canEnableVerifyBtn:boolean=true;

  private _cloneProfile: UserProfile;
  @Input()
  public set cloneProfile( v: UserProfile){
    if(!this._cloneProfile && v){
      this._cloneProfile = v;
      this.setCountryCode()
    }else{
      this._cloneProfile= v;
    }
  }
  public get cloneProfile(){
    return this._cloneProfile;
  }


  @Output()
  cancel = new EventEmitter();

  @Output()
  onRegistered = new EventEmitter();

  @Input()
  userProfile: UserProfile;

  canShowVerificationCode: boolean = false;
  isDisable: boolean = false;
  mobileNotChanged: boolean = true;
  otpNumber: string;

  isBusy : boolean = false;

  constructor( private userService: UserServices, public ErrorshowService:ErrorshowService, 
    //private translate: TranslateService,
    private countryCode:CountryCodeService,
    //private router: UIRouter,
    private snackBar:MatSnackBar) {
    //translate.use('en');
    this.errorMap = new MapService();
  }

  ngOnInit() {
    this.getCountryCode();
  }

  cancelEdit():void{
    this.cancel.emit();
  }

  setCountryCode(){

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

    $("#phone").intlTelInput("setCountry", this.cloneProfile.cCode);
  }

  getCountryCode() {
    this.allCountries = this.countryCode.countryCodeList();
  }

  updateUser() {
    if (this.validateRegisterUpdate(0)) {
      this.isBusy = true;
      let profile: UserProfile = Utils.cleanObject (JSON.parse(JSON.stringify(this.cloneProfile)));
      this.userService.putUserProfile(profile).subscribe(
          (res) => {
            // this.userProfile = res.user;
            // this.onRegistered.emit(res.user);
            // this.isBusy= false;
            // this.snackBar.open( res.message, null,  { duration: snakBarTimeOut });
          },
          (error) => {
            this.isBusy = false;
            if(error.error && error.error.status && error.error.status == 401){
              localStorage.clear();
             // this.router.stateService.go('login.Home');
            }else if(error.status == 405){
              this.snackBar.open("Invalid Mail or Phone No", null,  { duration: snakBarTimeOut });
            }else{
              this.snackBar.open( MESSAGES.msg.ERR47, null,  { duration: snakBarTimeOut });
            }
          });
    }else{
      this.snackBar.open("Must enter all values", null,  { duration: snakBarTimeOut });
    }
  }

  //stored temporary mobile number in this varibale
  tempNumberValues = { 
    mbNo  :'',
    cCode :'', 
    cntNo :''
  };

  updatePhoneNumber(){
    if(this.phoneValid()){
      this.isBusy = true;
      var input = $("#phone");
      let cCodeVal=JSON.parse(JSON.stringify(input.intlTelInput("getSelectedCountryData")));

      //update the mobile number and cnt number and country code in below part
      this.tempNumberValues.cCode=cCodeVal.iso2;
      this.tempNumberValues.cntNo = this.cloneProfile.cntNo;
      this.tempNumberValues.mbNo = "+" + cCodeVal.dialCode + this.cloneProfile.cntNo;
      this.userService.changeMobileNumber(this.tempNumberValues.mbNo).subscribe(
        resp => {
          this.canShowVerificationCode = true;
          this.isDisable = true;
          // //Todo  need change below line after integrate country code
          // // this.userProfile.mbNo =  this.cloneProfile.mbNo;
          this.isBusy = false;
          // this.verifyOtp();
        },
        error => {
          this.isBusy = false;
          this.ErrorshowService.Showerror(error.status);
        }
      )
    }else{

    }
  }

  onKeyOtp(){
    if(this.otpNumber){
      this.canEnableVerifyBtn=false;
    }
  }


  oldVerifyOtp(){
    if(!ValidationHelper.isNullOrEmpty(this.otpNumber)){
      this.isBusy = true;
     
      this.userService.verifyOtp(this.otpNumber, this.cloneProfile.mbNo, this.cloneProfile.cCode, this.cloneProfile.cntNo, "USER").subscribe(
        resp => {
            //Todo need to change below line after integrate country code
            //below two values used to changed the mobilenumber while verification
            this.cloneProfile.cntNo = this.tempNumberValues.cntNo;
            this.cloneProfile.mbNo = this.tempNumberValues.mbNo;
            this.isMobileNumDisable = true;
            this.isDisable = false;
            this.canShowVerificationCode = false;
            this.isBusy = false;
        },
        error => {
          this.isBusy = false;
          this.ErrorshowService.Showerror(error.status);
        }
      )
    }

  }

  verifyOtp(){
    this.canShowVerificationCode = true;
    this.isDisable = true;
    // var input = $("#phone");
    // let cCodeVal=JSON.parse(JSON.stringify(input.intlTelInput("getSelectedCountryData")));
    // this.cloneProfile.cCode=cCodeVal.iso2;
    // this.cloneProfile.mbNo ="+" + cCodeVal.dialCode + this.cloneProfile.cntNo;
    // // console.log("mob no",this.cloneProfile.mbNo);
    // var self = this;
    // var embedOpt = { "container" : ".verify-digits", "phoneNumber":"","theme":{}};
    // embedOpt.phoneNumber = self.cloneProfile.mbNo;
    // embedOpt.theme =  {label: '#3db54a'};
    // let localMblNo = embedOpt.phoneNumber;
    // Digits.embed(embedOpt).done(function (loginResponse) {
    //   var oAuthHeaders = loginResponse.oauth_echo_headers;
    //   var verifyData = {
    //     credentials: oAuthHeaders['X-Verify-Credentials-Authorization'],
    //     apiUrl: oAuthHeaders['X-Auth-Service-Provider'],
    //     id:App.userId
    //     // mobNo:self.cloneProfile.mbNo
    //   };
    //   $.ajax({
    //     type: 'POST',
    //     headers :{
    //       "Authorization" : App.authToken
    //     },
    //     url: Constants.baseUrl()+'/user/change_mobile_no',
    //     data: verifyData,
    //     success: function(res){
    //       self.isBusy = false;
    //       self.userProfile.mbNo = res.mobileNo;
    //       //Did Only For India
    //       let splitMbl = res.mobileNo.substr(3);
    //       self.cloneProfile.cntNo = splitMbl;
    //       self.userProfile.cntNo = self.cloneProfile.cntNo;
    //       self.isDisable = false;
    //       self.canShowVerificationCode = false;
    //     },
    //     error : function (err) {
    //       self.isBusy = false;
    //       self.errStatusCode=err.status;
    //       self.canShowVerificationCode = false;
    //       self.ErrorshowService.Showerror(err.status);
    //       if(err.status == 410){
    //         self.canShowVerificationCode = false;
    //       }
    //     }
    //   });
    // })
    // .fail(function(err){

    // });
  }

  onMobileChanged(){
    if((this.userProfile.cntNo == this.cloneProfile.cntNo)){
      this.mobileNotChanged = true;
      this.isDisable = false;
    }else{
      this.mobileNotChanged = false;
      this.isDisable = true;
    }
  }

  phoneValid(): boolean{
    if(ValidationHelper.isNullOrEmpty(this.cloneProfile.mbNo)){
      return  false;
    }else{
      return true;
    }
  }
  validateRegisterUpdate(validateCode:number):boolean {
    if (validateCode == 0){
      this.errorMap = new MapService();
    }
    if (validateCode == 0 || validateCode == 1) {
      if (this.cloneProfile.name == undefined ||
          this.cloneProfile.name ==null||
          this.cloneProfile.name.firstName == undefined
          || this.cloneProfile.name.firstName == null
          || this.cloneProfile.name.firstName == "") {
        this.errorMap.put("fName",MESSAGES.msg["ERR5"]);
      }else{
        this.errorMap.remove("fName");
      }
    }
    if (validateCode == 0 || validateCode == 2) {
      if (this.cloneProfile.name == undefined ||
          this. cloneProfile.name ==null ||
          this. cloneProfile.name.lastName == undefined
          || this. cloneProfile.name.lastName == null
          || this. cloneProfile.name.lastName == "") {
        this.errorMap.put("lName",MESSAGES.msg["ERR6"]);
      }else{
        this.errorMap.remove("lName");
      }
    }

    if (validateCode == 0 || validateCode == 3) {
      if (!this.cloneProfile.cCode) {
        this.errorMap.put("cc",MESSAGES.msg["ERR64"]);
      }else{
        this.errorMap.remove("cc");
      }
    }

    if (validateCode == 0 || validateCode == 4) {
      if (this. cloneProfile.cntNo == undefined
          || this. cloneProfile.cntNo == null
          || this. cloneProfile.cntNo == "") {
        this.errorMap.put("cntNo",MESSAGES.msg["ERR7"]);
      }
      else if(this.errStatusCode == 408){
        this.errorMap.put("cntNo",MESSAGES.msg["ERR7"]);
      }
      else{
        var regexp = new RegExp(REGEX.phoneNo);
        if (!regexp.test(this. cloneProfile.cntNo)) {
          this.errorMap.put("cntNo",MESSAGES.msg["ERR7"]);
        }else{
          this.errorMap.remove("cntNo");
        }
      }
    }

    if (validateCode == 0 ) { //|| validateCode == 5 || validateCode == 6 || validateCode == 7
      if (!this.cloneProfile.dob) {
        this.errorMap.put("dob",MESSAGES.msg["ERR9"]);
      }else{
        this.errorMap.remove("dob");
      }
    }

    if (validateCode == 0 || validateCode == 8) {
      if (this. cloneProfile.gender == undefined
          || this. cloneProfile.gender == null
          || this. cloneProfile.gender== "") {
        this.errorMap.put("gender",MESSAGES.msg["ERR10"]);
      }
      else{
        this.errorMap.remove("gender");
      }
    }

    if (validateCode == 0 || validateCode == 10) {
      if (this.cloneProfile.emailId == undefined
          || this.cloneProfile.emailId == null
          || this.cloneProfile.emailId == "") {
        this.errorMap.put("email",MESSAGES.msg["ERR2"]);
      }
      else{
        if(this.cloneProfile.emailId){
          var regexp = new RegExp(REGEX.email);
          if (!regexp.test(this.cloneProfile.emailId)) {
            this.errorMap.put("email",MESSAGES.msg["ERR3"]);
          }else{
            this.errorMap.remove("email");
          }
        }
        else{
          this.errorMap.remove("email");
        }
      }
    }

    if (validateCode == 0 || validateCode == 11) {
      if (this.cloneProfile.userAddress1 == undefined ||
          this.cloneProfile.userAddress1 ==null||
          this.cloneProfile.userAddress1 == undefined
          || this.cloneProfile.userAddress1 == null
          || this.cloneProfile.userAddress1 == "") {
        this.errorMap.put("userAddress1Valid",MESSAGES.msg["MSG59"]);
      }else{
        this.errorMap.remove("userAddress1Valid");
      }
    }

    if (validateCode == 0 || validateCode == 12) {
      if (this.cloneProfile.userAddress2 == undefined ||
          this.cloneProfile.userAddress2 ==null||
          this.cloneProfile.userAddress2 == undefined
          || this.cloneProfile.userAddress2 == null
          || this.cloneProfile.userAddress2 == "") {
        this.errorMap.put("userAddress2Valid",MESSAGES.msg["MSG60"]);
      }else{
        this.errorMap.remove("userAddress2Valid");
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

  onDateSelected(selectedDate: string){
    this.cloneProfile.dob = selectedDate;
    if (this.cloneProfile.dob == undefined
        || this.cloneProfile.dob == null
        || this.cloneProfile.dob== ""){
      this.errorMap.put("dob",MESSAGES.msg["ERR9"]);
    }else{
      this.errorMap.remove("dob");
    }
  }



}
