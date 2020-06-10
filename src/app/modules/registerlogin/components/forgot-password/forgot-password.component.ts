import {Component, ViewEncapsulation, OnInit} from '@angular/core';
//import {Transition, StateService} from "ui-router-ng2"
import { MatSnackBar } from "@angular/material/snack-bar"
import {Constants, MESSAGES, snakBarTimeOut} from "src/app/app.constants";
import {REGEX} from "src/app/data/service/regex.service";
import { MapService } from 'src/app/data/service/map.service';
//import {TranslateService} from 'ng2-translate';
import {SpinnerService} from 'src/app/data/service/spinner.service';
import { CountryCodeService } from 'src/app/data/service/country-code.service';
import { UserServices } from 'src/app/data/service/user.services';
import { App } from 'src/app/app.common';
import {ErrorshowService} from 'src/app/data/service/error_show.service';
import { ValidationHelper } from 'src/app/utils/validation-helper';
import { environment } from 'src/environments/environment';
import { Router } from '@angular/router';

declare var $: any;
@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss'],
  encapsulation: ViewEncapsulation.None

})
export class ForgotPasswordComponent implements OnInit {
//
  mobileNo: any; // it contains either Mobile number or EmailID.
  otp: string;
  //state: StateService;
  otpChecked = false;
  errorMap: any;
  loginStatusCode: any;
  OnChangeUName: any;
  isBusy: boolean;
  allCountries: any[];

  // public isCheckfp = true;
  private _isCheckfp = true;
  public get isCheckfp(): boolean {
    return this._isCheckfp;
  }
  public set isCheckfp(v: boolean) {
    this._isCheckfp = v;
    this.onForgotPasswordWindowShown();
  }

  otpCheck = true;
  public isMain: boolean;
  constructor(private userService: UserServices,private router:Router,
    public errorShow: ErrorshowService,
    // private trans: Transition,
    // private translate: TranslateService,
    private spinner: SpinnerService,
    private snackBar: MatSnackBar,
    private countryCode: CountryCodeService) {
    // this.state = this.trans.router.stateService;
    // translate.use('en');
    this.errorMap = new MapService();
  }
  ngOnInit() {
    this.getCountryCode();
    this.isCheckfp = true;
  }

  onForgotPasswordWindowShown() {
    if (this.isCheckfp) {
      setTimeout(function(){
        const input = $("#fPhone");
        // input.intlTelInput({
        //   initialCountry: "auto",
        //   autoHideDialCode: false,
        //   separateDialCode: true,
        //   formatOnDisplay: true,
        //   nationalMode: false,
        //   allowDropdown: true,
        //   geoIpLookup: function(callback) {
        //     $.get('https://ipinfo.io', function() {}, "jsonp").always(function(resp) {
        //       const countryCode = (resp && resp.country) ? resp.country : "";
        //       callback(countryCode);
        //     });
        //   },
        // });
      }, 200);
    }
  }

  getCountryCode() {
    this.allCountries = this.countryCode.countryCodeList();
  }

  backToHome() {
    localStorage.clear();
    // App.authToken = '';
    // App.userId = 'undefined';
    // App.isProfileSetup='undefined';
  }
  sendOtp() {
    if (this.mobileNo) {
      this.isBusy = true;
      this.userService.otpSignIn(this.mobileNo, environment.osType).subscribe(
          (resp) => {
            this.isCheckfp = false;
            this.isBusy = false;
          },
          (error) => {
            this.isBusy = false;
            if (error.status == 405) {
              this.snackBar.open(MESSAGES.msg.ERR59, null , { duration: snakBarTimeOut } );
            } else {
              this.snackBar.open(MESSAGES.msg.ERR61, null , { duration: snakBarTimeOut } );              
            }
          }
      );
    }
  }
  // Here we are using Login API because once the otp is generated we can use it as an password.
   checkOtp(){
    if(ValidationHelper.isNullOrEmpty(this.mobileNo) || (ValidationHelper.isNullOrEmpty(this.otp))){
      return;
    }
    this.isBusy = true;
    this.userService.verifyOtp(this.otp, this.mobileNo, null, null, 'FORGOT PASSWORD').subscribe(
      (resp:any) => {
        this.isBusy = false;
        App.authToken = resp.authorization;
        App.userId = resp.userId;
        App.isProfileSetup = 'true';
       // this.state.go('login.otpChangePassword');
       this.router.navigate(['registerlogin/changePassword'])
        App.registerData = '';
      },
      (error) => {
        this.isBusy = false;
            this.snackBar.open(MESSAGES.msg.ERR60, null , { duration: snakBarTimeOut } );
      }
    );

    // this.userService.userLogin(this.mobileNo, this.otp).subscribe(
    //   (resp) => {
    //     this.isBusy = false;
    //     App.authToken = resp.authorization;
    //     App.userId = resp.userId;
    //     //this.snackBar.open('OTP login success.' , null ,{ duration: snakBarTimeOut});
    //     if (resp.profileSetup) {
    //       this.state.go('login.CredaitHome.profilePage');
    //     } else {
    //       this.state.go('login.profileSelection');
    //     }
    //   },
    //   (error) => {
    //     this.isBusy = false;
    //     this.snackBar.open(MESSAGES.msg.ERR15, null ,{ duration: snakBarTimeOut});
  
    //   }
    // );
  }
  onChangeUName(value:any){
    this.OnChangeUName=value;
  }
  
  validateOTP(validateCode: number) {
    if (validateCode == 0) {
      this.errorMap = new MapService();
    }
  
    if (validateCode == 0 || validateCode == 1) {
      if (!this.mobileNo ) {
        this.errorMap.put("userName", MESSAGES.msg["ERR60"]);
      }
      else {
        var regexAlpha = new RegExp(REGEX.alpha);
        if(this.OnChangeUName.indexOf('@') > -1 || regexAlpha.test(this.mobileNo)){
          var regexpMail = new RegExp(REGEX.email);
          if(!regexpMail.test(this.mobileNo)){
            this.errorMap.put("userName",MESSAGES.msg["ERR2"]);
          }
          else {
            this.errorMap.remove("userName");
          }
        }
        else {
          var regexpMblNo = new RegExp(REGEX.phoneNo);
          if(!regexpMblNo.test(this.mobileNo)){
            this.errorMap.put("userName",MESSAGES.msg["ERR10"]);
          }
          else {
            this.errorMap.remove("userName");
          }
        }
      }
    }
  
    if (this.errorMap.isEmpty()) {
      return true;
    } else {
      return false;
    }
  }

  cp(){
   // this.state.go('login.otpChangePassword');
  }

}
