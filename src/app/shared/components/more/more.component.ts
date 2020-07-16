import {Component, Input, ViewContainerRef} from '@angular/core';
import { PlatformLocation } from '@angular/common'
import { DomSanitizer } from '@angular/platform-browser';
import { App } from 'src/app/app.common';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';
import { NavigationStart, NavigationError, NavigationEnd } from '@angular/router';
// import { StateService,TransitionService,UIRouter} from "ui-router-ng2"
// import { App } from '../../app.common'
// import {ConfirmDialogService} from "../../services/confirm-dialog.service";
// import {MdDialog, MdDialogConfig, MdDialogRef} from "@angular/material";
// import { DomSanitizer, SafeResourceUrl, SafeUrl} from '@angular/platform-browser';
import { Router } from '@angular/router';
import { ConfirmDialogService } from 'src/app/data/service/confirm-dialog.service';
import { log } from 'util';

declare var $:any;

@Component({
  selector: 'app-filling-instructions',
  template: `
      <div style="width: 60vw; position: relative;" class="video">
          <span class="closeBtn" (click)="done()">
          <img class="imgCls" src="../../../../assets/images/download.png" alt="">
          </span>
          <iframe style="margin-top: 20px;" width="100%" height="500" [src]="videoUrl" frameborder="0" allowfullscreen></iframe>
      </div>
  `,
    styleUrls: ['./more.component.scss']
})
export class FillingInstructions {
  videoUrl;

  constructor(private sanitizer: DomSanitizer, private dialogRef: MatDialogRef<FillingInstructions>){
    let dangerousVideoUrl = 'https://www.youtube.com/embed/' + App.DynamicLinkId;
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(dangerousVideoUrl);
  }

  done() {
    this.dialogRef.close();
  }
}


@Component({
  selector: 'app-more',
  templateUrl: './more.component.html',
  styleUrls: ['./more.component.scss']
})
export class MoreComponent {

  public power_icon='settings_power';
  isShowHomeIcon:boolean=false;
  localTran:boolean=false;
  pathName;
  dialogRef : MatDialogRef<any>;
  dynamicLink:any;
  isShowVideoIcon:boolean=false;
  currentUrl: string;


    constructor(
              public dialog:MatDialog,
              // public transitionService: TransitionService,
              private router:Router,
              private dialogsService: ConfirmDialogService,
              public vcr: ViewContainerRef, private location: PlatformLocation) {
      location.onPopState(() => {
          if(this.dialogRef){
              this.dialogRef.close();
          }
          this.currentUrl=this.router.url;
      });
      if(App.notProfileView){
          //this.fillingIns(App.notProfileView);
          this.fillingIns(this.router.url)
      }else {
          //this.fillingIns(App.currentState);
          this.fillingIns(this.router.url)
      }


    // uiRouter.transitionService.onSuccess({ to: 'app.CredaitHome.*' }, transition => {
    //   let uiroute = transition.router.stateService;
    //   let trans= transition;
    //   App.currentState =trans.router.globals.current.name;
    //   this.localTran=true;
    //   this.isShowHomeIcon=false;
    //   this.fillingIns(App.currentState);
    // });
    // uiRouter.transitionService.onSuccess({ to: 'app.*' }, transition => {
    //   let uiroute = transition.router.stateService;
    //   let trans= transition;
    //   App.notProfileView=trans.router.globals.current.name;
    //   this.pathName=trans.router.globals.current.name;
    //   if(App.isProfileSetup == 'true'){
    //     this.isShowHomeIcon=true;
    //   }else {
    //     this.isShowHomeIcon=false;
    //   }
    //  this.fillingIns(App.notProfileView);
    // });
    if(App.isProfileSetup == 'true' &&  App.notProfileView){
      this.isShowHomeIcon=true;
    }else {
      this.isShowHomeIcon=false;
    }
    console.log(`current  url >>>>>>>>>>>>>>>>>>>>>>>>> `, this.router.url)
    if(this.router.url === '/search' || this.router.url === '/search/result'||this.router.url === '/search/candidate-profile'){
      this.isShowHomeIcon=true;
    }
    if(this.router.url === '/search' || this.router.url === '/search/result'||this.router.url === '/search/candidate-profile'
    || this.router.url === '/home/company'||this.router.url ==='/home/associate'){
      this.isShowVideoIcon=true;
    }
    this.router.events.subscribe((val) => {
      // see also 
      if(val instanceof NavigationEnd){
        if(val.url === '/home/inbox;categoryId=profile' || val.url === '/home/associate' || val.url === '/home/company' 
         || val.url === '/home/inbox;categoryId=company' || val.url === '/home/inbox;categoryId=associate'){
           this.isShowVideoIcon = true;
        }
        else{
          this.isShowVideoIcon = false;
        }
      }
  });
  }

  gotoMainProfile(){
    App.currentState="";
    // this.stateService.go('app.CredaitHome.profilePage');
    this.router.navigate(['/home']);
  }

  fillingIns(pathName : string){

    switch (pathName){
      case 'app.CredaitHome.associateProfile':
            App.DynamicLinkId='Yy01rvimXQc';
            this.isShowVideoIcon=true;
            break;

      case 'app.CredaitHome.CompanyHomeComponent':
            App.DynamicLinkId='s_3mmTgmLoc';
            this.isShowVideoIcon=true;
            break;

      case 'app.SearchCandidate':
            App.DynamicLinkId='2TeMWEfBwAY';
            this.isShowVideoIcon=true;
            break;

      case 'app.SearchResultComponent':
            App.DynamicLinkId='2TeMWEfBwAY';
            this.isShowVideoIcon=true;
            break;

      case 'app.candidateProfile':
            App.DynamicLinkId='2TeMWEfBwAY';
            this.isShowVideoIcon=true;
            break;

      case 'app.CredaitHome.CredaitInbox':
            App.DynamicLinkId='h01XvUIZ17g';
            this.isShowVideoIcon=true;
            console.log("iam in")
            break;

      case 'app.CredaitHome.CredaitInboxDetail':
            App.DynamicLinkId='h01XvUIZ17g';
            console.log("iam in")
            this.isShowVideoIcon=true;
            break;

      case 'app.profileSetup':
            this.isShowVideoIcon=true;
            if(App.ProfileSetupCategory == 'Avail'){
              App.DynamicLinkId='dUrFi9Kq6n8';
            }else if(App.ProfileSetupCategory == 'Past'){
              App.DynamicLinkId='ewxh5g-K7KU';
            }else if(App.ProfileSetupCategory == 'Dream'){
              App.DynamicLinkId='XyWZ-qWqgc';
            }else {
              App.DynamicLinkId='kb9nGE1YmPA';
            }
            break;

      default:
        this.isShowVideoIcon=false;
        return;
    }
  }

  fillingInstructions(){
    // const config = new MatDialogConfig();
    // config.viewContainerRef=this.vcr;
    this.dialogRef = this.dialog.open(FillingInstructions);
    this.dialogRef.afterClosed().subscribe(
        result => {
          if(result){
          }
          this.dialogRef = null;
        }
    )
  }

  faqLink(){
    var win = window.open('https://www.credait.com/faq/', '_blank');
    win.focus();
  }

  signOut(){
    App.isOTPSignin='false';
    App.registerData='';
    if(this.router.url=='/profile-setup'){
      this.dialogsService
          .confirm('Confirm Sign out', 'Your profile setup will be lost. Do you want to continue?', this.vcr)
          .subscribe(res => {
            if(res){
              localStorage.clear();
              this.router.navigate(['/registerlogin']);
              // this.stateService.go('login.Home');
            }
          });
    }else {
      localStorage.clear();
      this.router.navigate(['/registerlogin']);
      // this.stateService.go('login.Home');
    }
  }

  settings(){
    // this.uiRouter.stateService.go('app.settings');
    this.router.navigate(['/setting']);
  }
  feedback(){
    // this.uiRouter.stateService.go('app.Feedback');
    window.open('https://www.credait.com/contact-us/', '_blank');
  }
}
