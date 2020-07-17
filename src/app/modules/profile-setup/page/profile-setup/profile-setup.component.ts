import {Component, OnInit, ViewContainerRef, Input, ViewChild} from '@angular/core';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { App } from 'src/app/app.common';
import { MESSAGES, snakBarTimeOut } from 'src/app/app.constants';
// import {MdDialog, MdDialogConfig, MdDialogRef} from '@angular/material';
// import { Transition, StateService, UIRouter} from 'ui-router-ng2';
// import {App} from "../../app.common";


// import { UserDetail} from '../../services/DTOs/user'
// import { UserProfile} from '../../services/DTOs/profile'
// import {SuccessPopupComponent} from "../../shared/success-popup/success-popup.component";
// import {UserServices} from '../../services/user.services'
// import {PastCredentialComponent} from "../../shared/past-credential/past-credential.component";
// import {SnackDurationService} from '../../services/snack-duration.service';
// import {MdSnackBar} from '@angular/material';
// import { MESSAGES, snakBarTimeOut } from '../../app.constants'
// import {ErrorshowService} from "../../services/error_show.service";
import { SuccessPopupComponent } from 'src/app/shared/components/success-popup/success-popup.component';
import { UserProfile } from 'src/app/data/service/DTOs/profile';
import { UserServices } from 'src/app/data/service/user.services';
import { ErrorshowService } from '../../../../data/service/error_show.service';
import { Router } from '@angular/router';

declare var $: any;

@Component({
  selector: 'app-profile-setup',
  templateUrl: './profile-setup.component.html',
  styleUrls: ['./profile-setup.component.scss']
})
export class ProfileSetupComponent implements OnInit {

  //raj fix
  registrationSpinner:boolean = false;
  // state: StateService;
  public userProfile: UserProfile;
  public current_fs : any ;
  public next_fs : any ;
  public previous_fs : any; //sections
  isBusy:boolean;
  alterCareer:any;
  canEnableNext:boolean=false;
  isPastAvail:boolean=false;
  public availableArrow:boolean=true;

  isOtherFieldValid:boolean=false;
  isSuperSkillValid:boolean=true;
  isReload:boolean=false;
  userLocalDetails:UserProfile;
  dialogRef: MatDialogRef<SuccessPopupComponent>;

  constructor(public dialog:MatDialog,
              public ErrorshowService:ErrorshowService,
              public vcr:ViewContainerRef,
              private userService: UserServices,
              private router: Router,
              private snackBar:MatSnackBar) {
    // this.state = this.router.stateService;
    App.ProfileSetupCategory = 'Avail';
    // $(window).on('load', function(){
    //   var self = this;
    //   self.isReload=true;
    //   App.registerData = '';
    // });
    if (App.registerData && App.currentState &&  App.currentState != 'app.profileSetup') {
      const regData = App.registerData;
      const temp = this.getUserProfile(JSON.parse(App.registerData));
      if (!regData || !temp || !temp.past) {
        this.getUserDetails();
      } else {
        this.userProfile = temp;
        this.checkIsValid();
      }
    }else {
     this.getUserDetails();
    }
    // uiRouter.transitionService.onSuccess({ to: 'app.*' }, transition => {
    //   let uiroute = transition.router.stateService;
    //   let trans= transition;
    //   App.currentState = trans.router.globals.current.name;
      if(this.userProfile && !this.isReload){
        App.registerData = JSON.stringify(this.userProfile);
      }else {
        App.registerData = '';
      }
    // });
  }

  getUserDetails(){
    this.isBusy = true;
    this.userService.getUserProfile().subscribe(
        (resp:any) => {
          this.userProfile = this.getUserProfile(resp.user);
          this.isBusy = false;
        },
        error => {
          this.isBusy = false;
          this.ErrorshowService.Showerror(error.status);
        }
    );
  }

  getUserProfile(response: any): UserProfile {
    let userPro = new UserProfile();
    userPro.id = response.id;
    userPro.mbNo = response.mbNo;
    userPro.emailId = response.emailId;
    userPro.location = response.locatio;
    userPro.past = response.past;
    userPro.future = response.future;
    userPro.dreamJob = response.dreamJob  ;
    userPro.traitMatrix = response.traitMatrix  ;
    userPro.flag = response.flag ||  {
      'freelance': '',
      'full': '',
      'part': ''
    };
    // userPro.userPassword = response.userPassword;
    userPro.gender = response.gender;
    userPro.dob = response.dob;
    // userPro.otp = response.otp;
    userPro.tz = response.tz;
    userPro.visibility = response.visibility;
    userPro.experienceLevel = response.experienceLevel;
    this.userLocalDetails = userPro;
    return userPro;
  }
  
  checkIsValid() {
    if( this.userProfile.past &&
        (this.userProfile.past.industry && this.userProfile.past.industry.length != 0 ||
        this.userProfile.past.subIndustry  && this.userProfile.past.subIndustry.length != 0 ||
        this.userProfile.past.subjectExpertise  && this.userProfile.past.subjectExpertise.length != 0 ||
        this.userProfile.past.tools  && this.userProfile.past.tools.length != 0 ||
        this.userProfile.past.spokenLanguages  && this.userProfile.past.spokenLanguages.length != 0)
        && this.userProfile.past.talents && this.userProfile.past.talents.length != 0){
      this.canEnableNext = true;
    }else {
      this.canEnableNext = false;
    }
  }
  ngOnInit() {
    // window.history.forward();
    $(".next").click(function(){
      this.current_fs = $(this).parent();
      this.next_fs = $(this).parent().next();
      $("#progressbar li").eq($("section").index(this.next_fs)).addClass("active");
      this.next_fs.show();
      this.current_fs.hide();
    });
    $(".previous").click(function(){
      this.current_fs = $(this).parent();
      this.previous_fs = $(this).parent().prev();
      //de-activate current step on progressbar
      $("#progressbar li").eq($("section").index(this.current_fs)).removeClass("active");
      this.previous_fs.show();
      this.current_fs.hide();
    });
    $(".submit").click(function(){
      return false;
    })
  }

  CheckEve(){
    alert("FF")
  }
  submitProfile(){
    if (this.userProfile.sameCred) {
      this.userProfile.future = this.userProfile.past;
    }
    this.isBusy = true;
    // if(!this.userProfile.experienceLevel){
    //   this.snackBar.open(MESSAGES.msg.ALERT20, null, { duration: snakBarTimeOut});
    //   return;
    // }
    this.userService.putUserProfile(this.userProfile).subscribe(
      resp => {
        App.isOTPSignin='false';
        App.registerData='';
        App.currentState='';
        this.isBusy = false;
        //this.router.stateService.go('app.CredaitHome.profilePage',{canShowWelcomeMsg: true});
        this.router.navigate(['/home']);
        this.successPopUp();
      },
      error => {
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      }
    );
  }
  beforeClick() {
    this.snackBar.open(MESSAGES.msg["ALERT32"], null, {duration : snakBarTimeOut});
  }
  successPopUp() {
      // const config = new MdDialogConfig();
      // config.viewContainerRef = this.vcr;
      // config.disableClose = true;
      this.dialogRef = this.dialog.open(SuccessPopupComponent, {
        disableClose:true,
        data: {name: "SuccessPopup", type: "success"}
      });
      // this.dialogRef.afterClosed().subscribe(res => this.dialogRef = null);
      const context = this;
      App.isProfileSetup = 'true';
      this.userProfile = undefined;
      setTimeout(() => {
        context.dialogRef.close();
        App.currentState = '';
        // context.router.stateService.go('app.CredaitHome.profilePage');
      }, 5000);
  }

  setupCategory(category : string) {
    // var sd = {};
    
    switch (category){
      case 'Avail':
        App.ProfileSetupCategory = 'Avail';
        App.DynamicLinkId='dUrFi9Kq6n8';
        break;
      case 'Past':
        App.ProfileSetupCategory = 'Past';
        App.DynamicLinkId='ewxh5g-K7KU';
        break;
      case 'Dream':
        App.ProfileSetupCategory = 'Dream';
        App.DynamicLinkId='rXyWZ-qWqgc';
        break;
      case 'Trait':
        App.ProfileSetupCategory = 'Trait';
        App.DynamicLinkId='kb9nGE1YmPA';
        break;
      default:
        App.ProfileSetupCategory = 'Avail';
        App.DynamicLinkId='dUrFi9Kq6n8';
        return;
    }
  }

  canGoNext(isValid: boolean){
    this.canEnableNext = isValid;
  }

  preventPopup(event) {
    event.preventDefault();
  }

  isPastAvailable(isPastAvail : boolean){
    this.isPastAvail=isPastAvail;
  }

  checkLocationValidation(locationValid :boolean){
    console.log('bool',locationValid)
    this.availableArrow = locationValid;
  }

  isOtherField(isOtherField : boolean){
    this.isOtherFieldValid=isOtherField;
  }

  isSuperSkill(isSuperSkill ){
    if(isSuperSkill.length){
      this.canEnableNext=true;
    }
    else this.canEnableNext=false;
    this.isSuperSkillValid = isSuperSkill;
  }
  alternateCareer(eve){
    console.log("show the log",eve.checked)
    this.alterCareer=eve.checked;
  }
  //jQuery time
}
