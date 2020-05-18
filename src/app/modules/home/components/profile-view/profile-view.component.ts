import {Component, OnInit, ViewContainerRef, Input, ViewChild, Output, EventEmitter} from '@angular/core';
import { SharedUserProfile } from 'src/app/data/service/shared-user-profile.service';
import { ProfileVisibilityStatus } from 'src/app/data/service/DTOs/common';
import { UserServices } from 'src/app/data/service/user.services';
import { AssociateServices } from 'src/app/data/service/associate.services';
import { SharedNavigate } from 'src/app/data/service/sharedNavigate.service';
import { CreditSerivces } from 'src/app/data/service/credit.services';
import { ErrorshowService } from 'src/app/data/service/error_show.service';
import { MatDialogRef, MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';


@Component({
  selector: 'profile-edit-dialog',
  template:`
<div class="profileEditDialog">
 <span class="commonCloseBtn" (click)="onRegister(false)">
          <i class="fa fa-times-circle" aria-hidden="true">
          <img src="../../../../../assets/images/download.png" alt="">
          </i>
  </span>
  <app-registration-update [userProfile]="userProfile" [cloneProfile]="editableProfile" *ngIf="isOwnProfile" (onRegistered)="onRegister()" ></app-registration-update>
  <app-associate-registration [isShowAssociateDetach]="isDetachAssociate" [associate]="editableProfile" [isEdit]="true" *ngIf="!isOwnProfile" (onUpdate)="onRegister()"> </app-associate-registration> 
</div>
`,
  styleUrls: ['./profile-view.component.scss']
})

export class ProfileEditDialog {
  editableProfile: any;
  userProfile: any;
  isOwnProfile: boolean;
  @Input() isDetachAssociate:boolean=false;
  constructor(public dialogRef: MatDialogRef<ProfileEditDialog>){
  }

  //if close the useredit popup send the false value in param and set the default profile data
  onRegister(close=true){
    if(close)
    this.userProfile= this.editableProfile;
    this.dialogRef.close(this.userProfile);
  }

}

@Component({
  selector: 'app-profile-view',
  templateUrl: './profile-view.component.html',
  styleUrls: ['./profile-view.component.scss'],
  providers: [SharedUserProfile]
})
export class ProfileViewComponent implements OnInit {

  isBusy: boolean;
  dialogRef : MatDialogRef<ProfileEditDialog>;


  @Input() 
  userProfile : any;

  @Input()
  isOwnProfile: boolean = true;

 
  private _dateOfBirth : Date;

  @Input()
  public get dateOfBirth():Date{
    if(this.userProfile){
      return this._dateOfBirth = new Date(this.userProfile.dob);
    }else{
      return ;
    }
  }
  public set dateOfBirth(value: Date) {
    this._dateOfBirth = value;
  }

  @Output() 
   onProfileUpdate = new EventEmitter<any>();

 
  private  _profileVisibility : boolean = true;
  @Input()
  public get profileVisibility() : boolean {
    return this._profileVisibility = (this.userProfile.visibility == ProfileVisibilityStatus.public)? true: false;
  }
  public set profileVisibility(value: boolean) {
    this._profileVisibility = value;
  }

  // state: StateService;
  
  constructor(public dialog:MatDialog,
              public vcr:ViewContainerRef,
              private userServices : UserServices,
              private associateServices: AssociateServices,
              // public transitionService: TransitionService,
              // private transition: Transition,
              // private uiRouter: UIRouter,
              // stateService: StateService,
              private router:Router,
              private serv:SharedNavigate,
              public creditService:CreditSerivces,
              public errorshowService:ErrorshowService,
              private snackBar:MatSnackBar)
  {

    // this.state = stateService;
  }

  tokenType;
  tokenCount;
  expirytokenDate;
  
  ngOnInit() {

    let Data = {
      "type":"INDIVIDUAL",
      "companyId":""
    }
   Data.companyId = localStorage.getItem('userId');

    this.creditService.getSearchToken(Data).subscribe(
      (resp:any) => {

        this.tokenCount = resp.result.freeToken;
        this.tokenType = "individual";

        var convertDate = new Date(resp.result.assignedDate);
        //this below code added 24 hours added
        convertDate.setHours(convertDate.getHours() + 24)
        
        if(resp.result.assignedDate)
        this.expirytokenDate = convertDate;

      },error=>{

      }

    )
  }

  catId;

  buyMoreBtn(){
    //redirect the payment page when user dont have token
        this.catId = 'profile';
        // this.state.go('app.CredaitHome.Payment');
        this.router.navigate(['/home/myPay',{isCategory:this.catId}])
        this.serv.raiseEvent("me")
     
  }

  profileVisibilityChanged(event: any): void{
    var profile = JSON.parse(JSON.stringify(this.userProfile));
    if(event.checked){ //Public
      profile.visibility = ProfileVisibilityStatus.public;
    }else{  // confidential
      profile.visibility = ProfileVisibilityStatus.confidential;
    }
    if(this.userProfile.visibility === profile.visibility){
      return;
    }
    this.isBusy= true;
    if(this.isOwnProfile){

      this.userServices.putUserProfile(profile).subscribe(
        (resp:any) => { 
          this.isBusy= false;
          this.userProfile = resp.user;
        },
        error => {
          this.isBusy= false;
          this.errorshowService.Showerror(error.status);
        }
      )
    }else{
      this.associateServices.updateAssociateProfile(profile).subscribe(
        (resp:any) => {
          this.isBusy= false;
          this.userProfile = resp.associate;
        },
        error => {
          this.isBusy= false;
          this.errorshowService.Showerror(error.status);
        }
      )
    }
  }


  ProfileEdit(){
    const config = new MatDialogConfig();
    config.viewContainerRef = this.vcr;
    this.dialogRef = this.dialog.open(ProfileEditDialog, config);
    this.dialogRef.componentInstance.editableProfile = JSON.parse(JSON.stringify(this.userProfile));
    this.dialogRef.componentInstance.userProfile = this.userProfile;
    this.dialogRef.componentInstance.isOwnProfile = this.isOwnProfile;
    this.dialogRef.afterClosed().subscribe(
      result => {
        if(result){
          this.userProfile = result;
          this.onProfileUpdate.emit(this.userProfile);
        }
        this.dialogRef = null;
      }
    )
  }


}
