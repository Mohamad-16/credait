import { Component, OnInit,ViewContainerRef } from '@angular/core';
import {MatDialog, MatDialogConfig, MatDialogRef} from '@angular/material/dialog';
import {MatSnackBar} from '@angular/material/snack-bar';
//import {Transition, StateService, UIRouter} from "ui-router-ng2"
//import {SucessPopup1Component} from "src/app/shared/sucess-popup1/sucess-popup1.component";

import { UserServices } from 'src/app/data/service/user.services'
import { AssociateServices } from 'src/app/data/service/associate.services'
import { AssociateProfile } from 'src/app/data/service/DTOs/associate'
import { Flag, DreamJob, Past, Future } from 'src/app/data/service/DTOs/common'
import { App } from 'src/app/app.common'
import { MESSAGES, snakBarTimeOut } from 'src/app/app.constants'
import {ErrorshowService} from "src/app/data/service/error_show.service";
import { Router } from '@angular/router';

declare var $: any;


@Component({
  selector: 'app-associate-profile-setup',
  templateUrl: './associate-profile-setup.component.html',
  styleUrls: ['./associate-profile-setup.component.scss']
})
export class AssociateProfileSetupComponent implements OnInit {

  successPopUp1(){
    const config = new MatDialogConfig();
    config.viewContainerRef=this.vcr;

    //this.dialog.open(SucessPopup1Component, config);
    //alert("successfully added")
  }

  associateProfile: AssociateProfile;
  isBusy:boolean=true;
  alterCareer:any;
  canEnableNext:boolean=false;
  isPastAvail:boolean=false;
  public availableArrow:boolean=true;
  //raj fix
  registrationSpinner:boolean = false;


  public current_fs : any ;
  public next_fs : any ;
  public previous_fs : any; //sections
  //state: StateService;
  canGoNext(isValid: boolean){
    this.canEnableNext = isValid;
  }

  constructor(public dialog:MatDialog,
              public ErrorshowService:ErrorshowService,
              //private router: UIRouter,
              public vcr:ViewContainerRef,
              private userService:UserServices,
              private associateServices: AssociateServices,
              //private trans: Transition,
              private route:Router,
              private snackBar: MatSnackBar)
  {
    this.isBusy = true;
    this.associateServices.getAssociateProfile(App.newAssociateId).subscribe(
      (resp:any) => {
        this.associateProfile = this.getAssociateProfile(resp.associate);
        this.isBusy = false;

      },
      error => {
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      }
    );
    //this.state = this.trans.router.stateService;
  }

  getAssociateProfile(profile : any): any{
    if(!profile.flag){
      profile.flag = new Flag();
    }
    if(!profile.dreamJob){
      profile.dreamJob = new DreamJob();
    }
    if(!profile.past){
      profile.past = new Past();
    }
    if(!profile.future){
      profile.future = new Future();
    }
    if(!profile.traitMatrix){
      profile.traitMatrix = new Array<any>();
    }
    return profile;
  }

  isPastAvailable(isPastAvail : boolean){
    this.isPastAvail=isPastAvail;
  }

  ngOnInit() {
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
  //jQuery time

  updateAssociateProfile(): void {
    this.isBusy = true;
    // if(!this.associateProfile.experienceLevel){
    //   this.snackBar.open(MESSAGES.msg.ALERT20, null, { duration: snakBarTimeOut});
    //   return;
    // }
    this.associateServices.updateAssociateProfile(this.associateProfile).subscribe(
      resp => {
        this.isBusy = false;
       // this.state.go('app.CredaitHome.associateProfile');
       this.route.navigate(['/home/associate']);
      },
      error => {
        this.ErrorshowService.Showerror(error.status);
      }
    );
  }

  checkLocationValidation(locationValid :boolean){
    this.availableArrow = locationValid;
  }

  preventPopup(event) {
    event.preventDefault();
  }

  alternateCareer(eve){
    console.log("show the log",eve.checked)
    this.alterCareer=eve.checked;
  }
}
