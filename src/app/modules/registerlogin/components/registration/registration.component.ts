import {Component, OnInit, ViewContainerRef, Input, EventEmitter, AfterViewInit} from '@angular/core';
import { UserServices } from 'src/app/core/service/user.services';
import { User } from 'src/app/core/service/DTOs/user';
import { UserProfile } from 'src/app/core/service/DTOs/profile';
import { SpinnerService } from 'src/app/core/service/spinner.service';
import { App } from 'src/app/app.common';
import { MapService } from 'src/app/core/service/map.service';
import { Utils } from 'src/app/utils/Utils';
import { MESSAGES } from 'src/app/app.constants';
import { ValidationHelper } from 'src/app/utils/validation-helper';
import { MatDialog } from '@angular/material/dialog';
import { ErrorshowService } from '../../../../core/service/error_show.service';
import { SharedUserProfile } from 'src/app/core/service/shared-user-profile.service';
import { CountryCodeService } from 'src/app/core/service/country-code.service';
import { REGEX } from 'src/app/core/service/regex.service';
import { PrivacyComponent } from 'src/app/shared/components/privacy/privacy.component';
import { TermsAndConditionsComponent } from 'src/app/shared/components/terms-and-conditions/terms-and-conditions.component';
import { Router, ActivatedRouteSnapshot, ActivatedRoute, NavigationEnd } from '@angular/router';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { SearchCountryField, TooltipLabel, CountryISO } from 'ngx-intl-tel-input';
declare var $: any;


@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.scss']
})
export class RegistrationComponent implements OnInit{

  separateDialCode = true;
	SearchCountryField = SearchCountryField;
	TooltipLabel = TooltipLabel;
	CountryISO = CountryISO;
	preferredCountries: CountryISO[] = [CountryISO.UnitedStates, CountryISO.UnitedKingdom];
	phoneForm = new FormGroup({
		phone: new FormControl(undefined, [Validators.required])
	});

	changePreferredCountries() {
		this.preferredCountries = [CountryISO.India, CountryISO.Canada];
	}

  @Input() user : User;
  selectedDay: any;
  selectedMonth: any;
  selectedYear: any;
  public isCorrect;
  public countryCodeNum:any;
  // dialogRef: MdDialogRef<any>;
  isEdit: boolean = false;
  // state: StateService;
  userDetail: UserProfile;
  private inputFocused = new EventEmitter();
  errorMap:any;
  errStatusCode:any;
  allCountries:any;
  tel:any;
  isBusy: boolean;
  datePicker:any;
  public cCodeJson;
  public localCCode;
  isAutoComplete:boolean=false;
  isReload:boolean=false;

  otp: string = "123456";  //default OTP

  constructor(public dialog: MatDialog, public vcr: ViewContainerRef,
              private userService: UserServices,
              // private trans: Transition,
              private sharedUserProfile: SharedUserProfile,
              // private translate: TranslateService,
              private spinnerService:SpinnerService,
              // public uiRouter: UIRouter,
              private router : Router,
              private activeRoute:ActivatedRoute,
              public ErrorshowService:ErrorshowService,
              private countryCode:CountryCodeService) {
    $(window).on('load', function(){
      this.isReload=true;
      App.registerData = '';
    });
    if(App.registerData && App.currentState &&  App.currentState != 'login.Home'){
      this.user= this.getRegisterDetail(JSON.parse(App.registerData));
    }else {
      this.user = new User();
    }

    // uiRouter.transitionService.onSuccess({ to: 'login.*' }, transition => {
    //   let uiroute = transition.router.stateService;
    //   let trans= transition;
    //   App.currentState = trans.router.globals.current.name;
    //   if(this.user && !this.isReload){
    //     App.registerData = JSON.stringify(this.user);
    //     if(App.registerData){
    //       this.user = this.getRegisterDetail(JSON.parse(App.registerData));
    //     }else {
    //       App.registerData='';
    //     }
    //   }else{
    //     App.registerData = '';
    //   }
    // });

    // translate.use('en');
    this.errorMap = new MapService();
    // this.state = this.trans.router.stateService;
  }


  ngOnInit() {
    // clean cache
    $('#emailId').attr('autocomplete', 'off');
    this.getCountryCode();
    const input = $("#phone");
    // input.intlTelInput({
    //   initialCountry: "auto",
    //   autoHideDialCode: false,
    //   separateDialCode: true,
    //   formatOnDisplay: true,
    //   nationalMode: false,
    //   allowDropdown: true,
    //   geoIpLookup: function(callback) {
    //     $.get("https://ipinfo.io", function() {}, "jsonp").always(function(resp) {
    //       const countryCode = (resp && resp.country) ? resp.country : "";
    //       callback(countryCode);
    //     });
    //   },
    // });
  }

  getRegisterDetail(response: any): User {
    // console.log("res",response);
    const user = new User();
    user.name.firstName = response.name.firstName || '';
    user.name.lastName = response.name.lastName || '';
    user.cntNo = response.cntNo || '';
    user.emailId = response.emailId || '';
    user.password = response.password || '';
    user.dob = response.dob || '';
    user.gender = response.gender || '';
    // console.log("user",user);
    return user;
  }

  onChange(value: any) {
  }
  
  CCMbl() {
  }


  isAlphabet(event) {
    let e = <KeyboardEvent> event;
    if(e.keyCode == 86 && e.ctrlKey === true || e.keyCode == 161){
      var regexp = new RegExp('^[0-9]+$');
      if(regexp.test(this.user.cntNo)){
        return;
      }else {
        this.user.cntNo = '';
      }
    }
  }

  isFocusOn(){
    $("#phone").focus();
  }

  getCountryCode() {
    this.allCountries = this.countryCode.countryCodeList();
  }
  registerUser() {
    if(this.validateRegister(0)) {
      var input = $("#phone"),
          output = $("#output");
      var iniCode = input.intlTelInput("getSelectedCountryData");

      let localCCode = JSON.parse(JSON.stringify(iniCode));


      this.user.cCode = localCCode.iso2 || +91;

      this.user.mbNo = '+' + localCCode.dialCode + this.user.cntNo;
      this.isBusy = true;
      let user: User;
      user = Utils.cleanObject<User>(JSON.parse(JSON.stringify(this.user)));
      this.userService.addUser(user).subscribe(
          (res) => {
            this.userDetail = this.getUserProfile(res.user);
            App.userId = this.userDetail.id;
            this.checkOtp();
            // set user profile for future use in Profile setup.
            SharedUserProfile.userProfile = this.userDetail;
          },
          (error) => {
            this.isBusy = false;
            this.errStatusCode = error.status;
            this.ErrorshowService.Showerror(error.status);
          });
    }

  }

  getUserProfile(response: any): UserProfile {
    const userPro = new UserProfile();
    userPro.id = response.id;
    userPro.cntNo = response.cntNo;
    userPro.mbNo = response.mbNo;
    userPro.emailId = response.emailId;
    userPro.gender = response.gender;
    userPro.dob = response.dob;
    userPro.otp = response.otp;
    userPro.tz = response.tz;
    userPro.visibility = response.visibility;
    userPro.experienceLevel = response.experienceLevel;
    return userPro;
  }

  validateRegister(validateCode:number):boolean {
    if (validateCode == 0){
      this.errorMap = new MapService();
    }
    if (validateCode == 0 || validateCode == 1) {
      if (this.user.name == undefined ||
            this.user.name ==null||
            this.user.name.firstName == undefined
          || this.user.name.firstName == null
          || this.user.name.firstName == "") {
        this.errorMap.put("fName",MESSAGES.msg["ERR5"]);
      }else{
        this.errorMap.remove("fName");
      }
    }
    if (validateCode == 0 || validateCode == 2) {
      if (this.user.name == undefined ||
          this.user.name ==null||
          this.user.name.lastName == undefined
          || this.user.name.lastName == null
          || this.user.name.lastName == "") {
        this.errorMap.put("lName",MESSAGES.msg["ERR6"]);
      }else{
        this.errorMap.remove("lName");
      }
    }

    if (validateCode == 0 || validateCode == 4) {
      if (this.user.cntNo == undefined
          || this.user.cntNo == null
          || this.user.cntNo == "") {
        this.errorMap.put("cntNo",MESSAGES.msg["ERR7"]);
      }
      else{
        var regexp = new RegExp(REGEX.phoneNo);
        if (!regexp.test(this.user.cntNo)) {
          this.errorMap.put("cntNo",MESSAGES.msg["ERR8"]);
        }else{
          this.errorMap.remove("cntNo");
        }
      }
    }

    if (validateCode == 0 || validateCode == 5) {
      if (this.user.password == undefined
          || this.user.password == null
          || this.user.password == "") {
        this.errorMap.put("password",MESSAGES.msg["ERR4"]);
      }
      else{
        if (this.user.password.length < 8 ) {
          this.errorMap.put("password",MESSAGES.msg["ERR52"]);
        }else{
          this.errorMap.remove("password");
        }
      }
    }
    if (validateCode == 0 || validateCode == 6) {
      if (this.user.dob == undefined
          || this.user.dob == null
          || this.user.dob== ""){
          this.errorMap.put("dob",MESSAGES.msg["ERR9"]);
      }else{
        this.errorMap.remove("dob");
      }
    }

    if (validateCode == 0 || validateCode == 9) {
      if (this.user.gender == undefined
          || this.user.gender == null
          || this.user.gender== "") {
        this.errorMap.put("gender",MESSAGES.msg["ERR10"]);
      }
      else{
          this.errorMap.remove("gender");
      }
    }

    if (validateCode == 0 || validateCode == 10) {
      if (this.user.emailId == undefined
          || this.user.emailId == null
          || this.user.emailId == "") {
        this.errorMap.put("email",MESSAGES.msg["ERR2"]);
      }
      else{
        if(this.user.emailId){
          var regexp = new RegExp(REGEX.email);
          if (!regexp.test(this.user.emailId)) {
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

  privacyDialogRef(isFlag) {
    // const config = new MdDialogConfig();
    // config.viewContainerRef = this.vcr;
    var innerWindowHgt = $(window).innerHeight();
    if(isFlag){
      const dialogRef = this.dialog.open(PrivacyComponent, {
        height:innerWindowHgt - 50 + 'px'
      });
    }else {
      const dialogRef = this.dialog.open(TermsAndConditionsComponent, {
        height:innerWindowHgt - 50 + 'px'
      });
    }
    // dialogRef.componentInstance.isDialog = true;
    // dialogRef.afterClosed().subscribe(result => {
    // dialogRef = null;
    // });
  }

  backKeyHandler(){
    // if(this && this.dialogRef){
    //   this.dialogRef.close();
    //   this.dialogRef = null;
    // }
  }

  onDateSelect(selectedDate: string){
    this.user.dob = selectedDate;
    if (this.user.dob == undefined
        || this.user.dob == null
        || this.user.dob== ""){
      this.errorMap.put("dob",MESSAGES.msg["ERR9"]);
    }else{
      this.errorMap.remove("dob");
    }
  }


  checkOtp() {
    if (ValidationHelper.isNullOrEmpty(this.otp) || (ValidationHelper.isNullOrEmpty(this.user.mbNo))) {
      return;
    }
    this.isBusy=true;
    this.userService.verifyOtp(this.otp, this.user.mbNo,null, null, "USER").subscribe(
      (result:any) => {
        this.isBusy = false;
        App.authToken = result.authorization;
        App.userId = result.userId;
        localStorage.setItem('libAddId',App.userId);
        // this.state.go('app.profileSelection');
        this.router.navigate(['/profile-setup'])
        
      },
      (error) => {
        this.isBusy = false;
        this.errStatusCode=error.status;
        this.ErrorshowService.Showerror(error.status);
      }
    );
  }
}
