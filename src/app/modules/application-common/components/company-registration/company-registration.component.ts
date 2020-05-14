import { Component, OnInit ,ViewContainerRef,Input, Output, EventEmitter,ElementRef} from '@angular/core';
import { MatDialogRef, MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Company } from 'src/app/data/service/DTOs/company';
import { AccountServices } from 'src/app/data/service/account.services';
import { CountryCodeService } from 'src/app/data/service/country-code.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MapService } from 'src/app/data/service/map.service';
import { App } from 'src/app/app.common';
import { ValidationHelper } from 'src/app/utils/validation-helper';
import { Utils } from 'src/app/utils/Utils';
import { MESSAGES, snakBarTimeOut } from 'src/app/app.constants';
import { REGEX } from 'src/app/data/service/regex.service';
import { TermsAndConditionsComponent } from 'src/app/shared/components/terms-and-conditions/terms-and-conditions.component';
import { ErrorshowService } from '../../../../data/service/error_show.service';
import { CredentialsPickerDialogComponent } from '../credentials-picker-dialog/credentials-picker-dialog.component';
import { CompanyServices } from '../../../../data/service/company.services';
import { Router } from '@angular/router';

declare var $:any;
// declare var Digits: any;

@Component({
  selector: 'company-registration-dialog',
  template: `
      <div class="companyPopUp">
              <span>Your Company Has been added !</span>
              <button mat-raised-button color="primary" uiSref="app.CredaitHome.CompanyProfilePageComponent">Go</button>
      </div>
  `
})
export class CompanyRegistrationDialog {

  constructor() {
    // if(window.history.back()) {
    //   this.dialogRef.close();
    // }
  }

}


@Component({
  selector: 'app-company-registration',
  templateUrl: './company-registration.component.html',
  styleUrls: ['./company-registration.component.scss']
})
export class CompanyRegistrationComponent implements OnInit {
  private countryCode: string;
  private contactNumber: string;
  isReload:boolean=false;
 

  private _company : Company;
  public get company() : Company {
    return this._company;
  }
  @Input()
  public set company(v : Company) {
    this._company = v;
    this.updateLocation();
    this.countryCode = this._company.cCode;
    this.contactNumber = this._company.cntNo;
  }

  private _locations : string;  
  public get locations() : string {
    return this._locations;
  }
  public set locations(v : string) {
    this._locations = v;
  }

  @Output()
  onUpdate = new EventEmitter();

  // state: StateService;
  allCountries:Array<any>;
  canShowChangeBtn:boolean=true;
  errorMap:any;
  errStatusCode:any;
  isDisable: boolean;
  mobileNotChanged: boolean = true;
  canShowVerificationCode: boolean=false;
  otp: string;
  isAgreed: boolean = false;

  isBusy : boolean ;
  isShowVBtn:boolean=true;
  defaultOtp: string = '123456';
  companyLocationArr:any=[];

  @Input() isUpdateCompany:boolean;

  autocompleteItemsForIndustory: Array<string>;
  autocompleteItemsForSubIndustory: Array <string>;

  @Output() validatorEmit = new EventEmitter();
  flag=false;
  @Input() companyHome:any;
  constructor(  public dialog: MatDialog,
                private companyService: CompanyServices,
                private accountService: AccountServices,
                // public viewContainerRef: ViewContainerRef,
                // private translate: TranslateService,
                // private trans: Transition,
                // stateService: StateService,
                public dialogRef:MatDialogRef<CredentialsPickerDialogComponent>,
                public pDialogRef:MatDialogRef<any>,
                private countryCodeService:CountryCodeService,
                private snackBar:MatSnackBar,
                // public uiRouter: UIRouter,
                private route:Router,
                public ErrorshowService:ErrorshowService,
                public element :ElementRef
  ) {
    this.isBusy = true;
    // translate.use('en');
    this.errorMap = new MapService();
    // this.state = stateService;
    $(window).on('load', function(){
      this.isReload=true;
      App.registerData = '';
    });
    if(App.registerData && App.currentState &&  App.currentState != 'app.CredaitHome.CompanyRegistrationComponent'){
      this.company= JSON.parse(App.registerData);
      console.log("inside 1",this.company);
    }else {
      this.company = new Company();
      console.log("else",this.company);
    }
    // uiRouter.transitionService.onSuccess({ to: 'app.*' }, transition => {
    //   let uiroute = transition.router.stateService;
    //   let trans= transition;
    //   App.currentState = trans.router.globals.current.name;
    //   if(this.company && !this.isReload){
    //     App.registerData = JSON.stringify(this.company);
    //     // if(App.registerData){
    //     //   this.company = JSON.parse(App.registerData);
    //     // }else {
    //     //   App.registerData='';
    //     // }
    //   }else{
    //     App.registerData = '';
    //   }
    // });

    this.accountService.listCredentials('INDUSTRY').subscribe(
      resp => {
        this.isBusy= false;
        let rawIndustries : Array<Credential> = resp.data;
        this.autocompleteItemsForIndustory = rawIndustries.map((cred:any) => cred.credentialName).sort();
      },
      error => {
        this.isBusy= false;
        this.ErrorshowService.Showerror(error.status);
      }
    );

    this.accountService.listCredentials('SUBINDUSTRY').subscribe(
      resp => {
        this.isBusy= false;
        let rawSubIndustries: Array<Credential> = resp.data;
        this.autocompleteItemsForSubIndustory = rawSubIndustries.map((cred:any) => cred.credentialName).sort();
      },
      error => {
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      }
    );
   // $("#phone").intlTelInput("setCountry", this.company.cCode);

  }

  ngOnInit() {
    
    this.getCountryCode();

    //on back press in browser
    var self = this;
    //$(window).on('popstate', self.backKeyHandler);

    var input = $("#phone");
    // input.intlTelInput({
    //   initialCountry: "auto",
    //   autoHideDialCode: false,
    //   separateDialCode: true,
    //   formatOnDisplay: true,
    //   nationalMode: false,
    //   allowDropdown: true,
    //   placeholderNumberType: "MOBILE",
    //   geoIpLookup: function(callback) {
    //     $.get("https://ipinfo.io", function() {}, "jsonp").always(function(resp) {
    //       var countryCode = (resp && resp.country) ? resp.country : "";
    //       callback(countryCode);
    //     });
    //   },
    // });

  }
  
  onMobileChanged(){
    if(!this.isUpdateCompany)
      return;

    if((this.contactNumber == this.company.cntNo) && (this.countryCode == this.company.cCode)){
      this.mobileNotChanged = true;
      this.isDisable = false;
    }else{
      this.mobileNotChanged = false;
      this.isDisable = true;
    }
  }
  city: String;
  // getAddress(event: any){
  //   var address = event['formatted_address'];
  //   console.log(this.city);
  //   if(address) {
  //     this.city = '';
  //   }
  //   if(this.companyLocationArr){
  //     if(this.companyLocationArr && (this.companyLocationArr.indexOf(address) == -1) && (this.companyLocationArr.length < 10)){
  //       console.log('city',address)
  //       this.companyLocationArr.push(address);
  //     } else if(!this.companyLocationArr || !this.companyLocationArr.length){
  //       this.companyLocationArr = [];
  //       this.companyLocationArr.push(address);
  //     }
  //   }
  // }
  changeCntNo(){
    var input = $("#phone");
    var iniCode// = input.intlTelInput("getSelectedCountryData");
    // let localCCode = JSON.parse(JSON.stringify(iniCode));
    // this.company.cCode=localCCode.iso2;
    this.company.cCode = 'in';
    let localCCode:any = {};
     localCCode.dialCode = '91';
    this.company.mbNo = '+' + localCCode.dialCode + this.company.cntNo;
    if(this.phoneValid()) {
      this.isBusy=true;
      this.companyService.changeMobileNumber(this.company.id,this.company.mbNo).subscribe(
              resp => {
                this.canShowVerificationCode = true;
                this.isDisable = true;
                // this.verifyOtp();
                this.isBusy=false;
              },
              error => {
                this.isBusy=false;
                if(error) {
                  this.ErrorshowService.Showerror(error.status);
                }
              }
          );
    } else {
      
    }
  }

  isTypeOtp(){
    if(this.otp){
      this.isShowVBtn=false;
    }else{
      this.isShowVBtn = true;
    }
  }
  
  verifyOtp(){
    var otpCode;
    if(this.isUpdateCompany)
      otpCode = this.otp;
    else 
      otpCode = this.defaultOtp;

    if(!ValidationHelper.isNullOrEmpty(otpCode)){
      this.isBusy = true;
      this.companyService.verifyCompanyOtp(otpCode, this.company.mbNo, this.company.cCode, this.company.cntNo, "COMPANY").subscribe(
        resp => {
          // this.isBusy = false;
          this.canShowVerificationCode = false;
          this.isDisable = false;
          if(this.isUpdateCompany){
            this.onUpdate.emit();
            this.isBusy = false;
          }else{
            var context = this;
            App.currentState="app.CredaitHome.CompanyHomeComponent";
            // context.state.go('app.CredaitHome.CompanyHomeComponent');
            context.isBusy = false;
          }
        },
        error => {
          this.isBusy = false;
          this.ErrorshowService.Showerror(error.status);
        }
      );
    }
  }


  // verifyCompanyDigits(){
  //   this.canShowVerificationCode = true;
  //   var self = this;
  //   var embedOpt = { "container" : ".verify-digits", "phoneNumber":"","theme":{}};
  //   embedOpt.phoneNumber = self.company.mbNo;
  //   embedOpt.theme =  {label: '#3db54a'};
  //   Digits.embed(embedOpt).done(function (loginResponse) {
  //     var oAuthHeaders = loginResponse.oauth_echo_headers;
  //     var verifyData = {
  //       credentials: oAuthHeaders['X-Verify-Credentials-Authorization'],
  //       apiUrl: oAuthHeaders['X-Auth-Service-Provider'],
  //       id:App.currentCompanyId,
  //       mobNo:self.company.mbNo
  //     };
  //     $.ajax({
  //       type: 'POST',
  //       url: Constants.baseUrl()+'/company/change_mbl_no',
  //       data: verifyData,
  //       success: function(res){
  //         self.canShowVerificationCode = false;
  //         self.isDisable = false;
  //         let splitMbl = res.mobileNo.substr(3);
  //         self.company.cntNo = splitMbl;
  //         self.company.mbNo=res.mobileNo;
  //         // self.isBusy = false;
  //       },
  //       error : function (err) {
  //         // self.isBusy = false;
  //         self.errStatusCode=err.status;
  //         if(err.status == 410){
  //           self.canShowVerificationCode = false;
  //         }
  //         self.ErrorshowService.Showerror(err.status);
  //       }
  //     });
  //   })
  //       .fail(function(err){
  //         self.canShowVerificationCode = false;
  //       });
  // }
  
  phoneValid(): boolean{
    if(ValidationHelper.isNullOrEmpty(this.company.cntNo)){
      return  false;
    }else{
      return true;
    }
  }
  onType(event){
    event.preventDefault();
  }
  updateLocation(){
    if(this.company && this.company.locations){
      this.companyLocationArr = this.company.locations;
      let locationStr: string='';
      let arrlen = this.company.locations.length;
      if(0 < arrlen){
        for(var i=0; i<arrlen; i++){
          if((i+1) == arrlen ){
            locationStr += this.company.locations[i];
          }else{
            locationStr += this.company.locations[i]+ ', ';
          }
        }
        this.locations = locationStr;
      }

    }
  }


  getCountryCode() {
    this.allCountries = this.countryCodeService.countryCodeList();
  }

  // isEnter(eve){
    
  // }

  companyRegistration(){
    console.log('location', this.companyLocationArr)
    // if(this.validateCompany(0)){
      // let locationsArr = this.locations.split(',').map(location=> location.trim());

      // this.company.locations = this.companyLocationArr;

      var input = $("#phone");

      var iniCode ;//=input.intlTelInput("getSelectedCountryData");

      // let localCCode=JSON.parse(JSON.stringify(iniCode));

      // this.company.cCode=localCCode.iso2;
      this.company.cCode ='in'
      let localCCode :any ={};
       localCCode.dialCode ="91";
      // let dialCode = this.allCountries.find( country => country.code == this.company.cCode).dial_code;

      let mobileNo = "+" + localCCode.dialCode + this.company.cntNo;
      if(this.company.cntNo == 'undefined' || this.company.cntNo == '' || this.company.cntNo == null ){
        this.company.mbNo = '';
        this.company.cCode = '';
      }else {
        this.company.mbNo = mobileNo;
      }
      Utils.cleanObject(this.company);
      this.isBusy = true;
      this.companyService.registerCompany(this.company).subscribe(
        resp => {
          if(this.companyHome)
          this.route.navigate(['/home/company']);
          App.currentCompanyId=resp.id;

          //This line user for after register the company landing page go to home page and profile setup value changed to true
          App.isProfileSetup = 'true';
          
          if(this.company.mbNo){
            // this.openOtpDialog(resp.id);
            // this.isBusy = false;
            var context = this;
            // setTimeout(function() {
              context.verifyOtp();
            // }, 4000);
          }else {
            var context = this;
            // setTimeout(()=>{
              App.currentState="app.CredaitHome.CompanyHomeComponent";
              this.route.navigate(['/home/company']);
              // context.state.go('app.CredaitHome.CompanyHomeComponent');
              context.isBusy = false;
            // },4000);
          }
        },
        error => {
          this.isBusy = false;
          // if(error.)
          // this.snackBar.open('This number is already registered', null ,{duration: snakBarTimeOut} );
          if(error.status == 475){
            this.snackBar.open(MESSAGES.msg["ALERT30"], null ,{duration: snakBarTimeOut} );
          }else{
            this.ErrorshowService.Showerror(error.status);
          }
        }
      );
    // }
  }

  updateCompany(){
    //alert("FFFFFFF");
    // console.log("update company");
    // if(this.validateCompany(0)){
      console.log('location', this.companyLocationArr)
      // let locationsArr = this.locations.split(',').map(location => location.trim());
      this.company.locations = this.companyLocationArr;
      // var input = $("#phone");
      // var iniCode ;//=input.intlTelInput("getSelectedCountryData");
      // let localCCode=JSON.parse(JSON.stringify(iniCode));
      // this.company.cCode=localCCode.iso2;
      // let dialCode = this.allCountries.find( country => country.code == this.company.cCode).dial_code;
      // console.log("update company");
      let mobileNo = "+91" + this.company.cntNo;
      this.company.mbNo = mobileNo;
      this.isBusy = true;
      this.companyService.editCompany(this.company).subscribe(
        resp => {
          this.isBusy = false;
          this.onUpdate.emit();
        },
        error => {
          this.isBusy = false;
          this.ErrorshowService.Showerror(error.status);
        }
      );
    // }
  }

  backKeyHandler(){
    if(this && this.dialogRef){
      this.dialogRef.close();
      this.dialogRef = null;
    }
  }

  // openOtpDialog(companyId: string) {
  //   const config = new MdDialogConfig();
  //   config.viewContainerRef = this.viewContainerRef;
  //   // config.disableClose = true;
  //   var self=this;
  //   // $(window).on('popstate', self.backKeyHandler);
  //   $(window).on('popstate', function () {
  //     self.dialogRef.close();
  //     self.dialogRef = null;
  //   });
  //   this.dialogRef = this.dialog.open(OtpVerifyDialogComponent, config);
  //   this.dialogRef.componentInstance.mobileNumber = this.company.mbNo;
  //   this.dialogRef.componentInstance.companyId = companyId;
  //   this.dialogRef.afterClosed().subscribe(result => {
  //     this.dialogRef = null;
  //     if (result === true) {
  //       App.currentState="app.CredaitHome.CompanyHomeComponent";
  //       this.state.go('app.CredaitHome.CompanyHomeComponent');
  //     }else if(result == 'isNumExits'){
  //       this.openOtpDialog(App.currentCompanyId);
  //     }else if(result == 'isCallBack'){
  //       $(window).off('popstate', self.backKeyHandler);
  //     }
  //     else {
  //       // console.log("compan otp err");
  //     }
  //   });
  // }

  validateCompany(validateCode:number) {
    if (validateCode == 0){
      this.errorMap = new MapService();
    }
    if (validateCode == 0 || validateCode == 2) {
      if (this.company.companyName == undefined
          || this.company.companyName== null
          || this.company.companyName== "") {
        this.errorMap.put("cName",MESSAGES.msg["ERR16"]);
      }else{
        this.errorMap.remove("cName");
      }
    }

    if (validateCode == 0 || validateCode == 3) {
      if (this.company.industry == undefined
          || this.company.industry == null
          || this.company.industry.length == 0) {
        this.errorMap.put("compIndustry",MESSAGES.msg["ERR17"]);
      }else{
        this.errorMap.remove("compIndustry");
      }
    }

    if (validateCode == 0 || validateCode == 4) {
      if (this.company.subIndustry == undefined
          || this.company.subIndustry == null
          || this.company.subIndustry.length == 0) {
        this.errorMap.put("compSubIndustry",MESSAGES.msg["ERR18"]);
      }else{
        this.errorMap.remove("compSubIndustry");
      }
    }
    // if (validateCode == 0 || validateCode == 5) {
    //   if (this.locations == undefined
    //       || this.locations == null
    //       || this.locations.length == 0) {
    //     this.errorMap.put("cLocation",MESSAGES.msg["ERR19"]);
    //   }else{
    //     this.errorMap.remove("cLocation");
    //   }
    // }
    // if (validateCode == 0 || validateCode == 6) {
    //   if (this.company.website== undefined
    //       || this.company.website == null
    //       || this.company.website == "") {
    //     this.errorMap.put("cSite",MESSAGES.msg["ERR72"]);
    //   }
    //   else{
    //     this.errorMap.remove("cSite");
    //   }
    // }

    if (validateCode == 0 || validateCode == 7) {
      if (this.company.emailId == undefined
          || this.company.emailId == null
          || this.company.emailId == "") {
        this.errorMap.put("cMail",MESSAGES.msg["ERR2"]);
      }else{
        var regexp = new RegExp(REGEX.email);
        if (!regexp.test(this.company.emailId)) {
          this.errorMap.put("cMail",MESSAGES.msg["ERR3"]);
        }else{
          this.errorMap.remove("cMail");
        }
      }
    }

    if (validateCode == 0 || validateCode == 8) {
      if (this.company.noOfEmployee == undefined
          || this.company.noOfEmployee == null
          || this.company.noOfEmployee== "") {
        this.errorMap.put("empNo",MESSAGES.msg["ERR21"]);
      }
      else{
        this.errorMap.remove("empNo");
      }
    }
    if(!this.isUpdateCompany){
      if (validateCode == 0 || validateCode == 9) {
        if (this.isAgreed == undefined
            || this.isAgreed == null||
            this.isAgreed == false) {
          this.errorMap.put("agreement",MESSAGES.msg["ERR44"]);
        }
        else{
          this.errorMap.remove("agreement");
        }
      }
    }


    // if (validateCode == 0 || validateCode == 10) {
    //   if (this.company.googleBusinessLink == undefined
    //       || this.company.googleBusinessLink == null
    //       || this.company.googleBusinessLink== "") {
    //     this.errorMap.put("gBusinessLink",MESSAGES.msg["ERR96"]);
    //   }
    //   else{
    //     this.errorMap.remove("gBusinessLink");
    //   }
    // }

    // if (validateCode == 0 || validateCode == 9) {
    //   if (this.company.cntNo == undefined
    //       || this.company.cntNo== null
    //       || this.company.cntNo== "") {
    //     this.errorMap.put("cMobile",MESSAGES.msg["ERR9"]);
    //   }
    //   else{
    //     var regexp = new RegExp(REGEX.phoneNo);
    //     if (!regexp.test(this.company.cntNo)) {
    //       this.errorMap.put("cMobile",MESSAGES.msg["ERR10"]);
    //     }else{
    //       this.errorMap.remove("cMobile");
    //     }
    //   }
    // }
    // if(validateCode == 0 || validateCode == 10){
    //   if(this.company.cCode == undefined
    //      || this.company.cCode == null
    //       || this.company.cCode == ''){
    //     this.errorMap.put("cc",MESSAGES.msg["ERR64"]);
    //   }
    //   else {
    //     this.errorMap.remove("cc");
    //   }
    // }


    if(!this.isUpdateCompany && !this.isAgreed){
      return false;
    }

    if(this.errorMap.isEmpty()){
      return true;
    }else{
      return false;
    }
  }

  isAlphabet(event){
    let e = <KeyboardEvent> event;
    if(e.keyCode == 86 && e.ctrlKey === true ||  e.keyCode == 161){
      var regexp = new RegExp('^[0-9]+$');
      if(regexp.test(this.company.cntNo)){
        return;
      }else {
        this.company.cntNo = '';
      }
    }
  }


  isAlphabetLandline(event){
    let e = <KeyboardEvent> event;
    if(e.keyCode == 86 && e.ctrlKey === true ||  e.keyCode == 161){
      var regexp = new RegExp('^[0-9]+$');
      if(regexp.test(this.company.landLine)){
        return;
      }else {
        this.company.landLine = '';
      }
    }
  }

  privacyDialogRef() {
    // const config = new MatDialogConfig();
    var innerWindowHgt = $(window).innerHeight();
    this.pDialogRef = this.dialog.open(TermsAndConditionsComponent, {
      height:innerWindowHgt - 50 + 'px'
    });
    this.pDialogRef.componentInstance.isDialog = true;
    this.pDialogRef.afterClosed().subscribe(result => {
      this.pDialogRef = null;
    });
  }

  companyCredential(key) {
    localStorage.setItem('libAddId',App.userId);
    // let config = new MatDialogConfig();
    // config.viewContainerRef = this.viewContainerRef; //CredentialsPickerDialogComponent
    this.dialogRef=this.dialog.open( CredentialsPickerDialogComponent);
    switch(key){
      case 'INDUSTRY':
        if(!this.company.industry) {
          this.company.industry = new Array<string>();
        }
        if(!this.autocompleteItemsForIndustory){
          this.autocompleteItemsForIndustory = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.company.industry;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForIndustory;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.isCompany =true;
        this.dialogRef.componentInstance.titleName = 'Industry';
        break;
      case 'SUBINDUSTRY':
        if(!this.company.subIndustry){
          this.company.subIndustry = new Array<string>();
        }
        if(!this.autocompleteItemsForSubIndustory){
          this.autocompleteItemsForSubIndustory = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.company.subIndustry;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForSubIndustory;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'SubIndustry';
        break;
    }
    this.dialogRef.afterClosed().subscribe(
        result =>{
          this.dialogRef =null;
        }
    )
      }

  getAddress(event: any){
    var address = event['formatted_address'];
    this.companyLocationArr.push(address);
    this.validatorEmit.emit(false);
    setTimeout(() =>{
      var fileUpload = $(this.element.nativeElement).find("input[type='text']");
      this.flag=true;
      fileUpload.trigger("click");
    },500)
  }

  
  check():void {

  }

  triggerClick(){
    // alert('click')
    if(this.flag){
      this.validatorEmit.emit(false);
    }else{
      this.validatorEmit.emit(true); 
    }
    
  }

  isEnter(event){
    if (event.keyCode == 13) {
      event.preventDefault();
    }
  }
  isCheckValue(){
    this.flag = false;
    if(this.companyLocationArr){
      // this.validatorEmit.emit(false);
    }else {
      this.validatorEmit.emit(true);
    }
  }
}
