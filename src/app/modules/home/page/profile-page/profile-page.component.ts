import { Component, OnInit, ViewContainerRef } from '@angular/core';
import { UserProfile } from 'src/app/data/service/DTOs/profile';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';
import { SuccessPopupComponent } from 'src/app/shared/components/success-popup/success-popup.component';
import { UserServices } from 'src/app/data/service/user.services';
import { SharedNavigate } from 'src/app/data/service/sharedNavigate.service';
import { App } from 'src/app/app.common';
import { ErrorshowService } from '../../../../data/service/error_show.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-page',
  templateUrl: './profile-page.component.html',
  styleUrls: ['./profile-page.component.scss']
})
export class ProfilePageComponent implements OnInit {

  userProfile: UserProfile;
  // state: StateService;
  isBusy:boolean;
  catId;

  //raj fix
  registrationSpinner:boolean = false;
    dialogRef : MatDialogRef<SuccessPopupComponent>;


  constructor(private userServices: UserServices,
              // private trans: Transition,
              // stateService: StateService,
              public dialog:MatDialog,
              private serv:SharedNavigate,
              public vcr:ViewContainerRef,
              private router : Router,
              public ErrorshowService:ErrorshowService) {
                // this.state = stateService;

    this.isBusy=true;
    if(App.userId){
      this.isBusy = true;
      this.userServices.getUserProfile().subscribe (
        (resp:any) => {
          this.userProfile = resp.user;//this.getUserProfile(resp.user);
          this.isBusy=false;
        },
        error => {
          this.isBusy = false;
          this.ErrorshowService.Showerror(error.status);
        }
      )
    }else{
      // this.router.stateService.go("login.Home");
    }
  }

  onUpdate(updatedProfile: any){
    this.userProfile = updatedProfile;
  }

  ngOnInit() {
    this.catId = 'profile';
    // this.state.go('app.CredaitHome.profilePage'); 
    
    if(localStorage.getItem('fromSearch')){
      this.router.navigate(['/home/myPay',{category:localStorage.getItem('fromSearch')}]);
      localStorage.removeItem('fromSearch')
    }
    
    this.serv.raiseEvent("me")
  }

  // successPopUp(){
  //     const config = new MatDialogConfig();
  //     config.viewContainerRef=this.vcr;
  //     config.disableClose = true;
  //     this.dialogRef = this.dialog.open(SuccessPopupComponent, config);
  //     //this.dialogRef.afterClosed().subscribe(res => this.dialogRef = null);
  //     var context = this;
  //     setTimeout(()=>{
  //       context.dialogRef.close();
  //       App.currentState='';
  //       context.router.stateService.go('app.CredaitHome.profilePage');
  //     },4000);
  // }
}
