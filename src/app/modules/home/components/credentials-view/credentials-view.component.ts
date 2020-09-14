import { Component,ViewContainerRef, Input, OnInit } from '@angular/core';
import { UserServices } from 'src/app/data/service/user.services';
import { AssociateServices } from 'src/app/data/service/associate.services';
import { App } from 'src/app/app.common';
import { MatDialogRef, MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorshowService } from '../../../../data/service/error_show.service';

@Component({
  selector: 'credential-edit-dialog',
  template:`
<div class="EditCredentialDialog">
           <span class="commonCloseBtn" (click)="dialogRef.close()">
           <i class="fa fa-times-circle" aria-hidden="true">
           <img class='closeIcon' src="../../../../../assets/images/download.png" alt="">
           </i>
        </span>
        <!-- <div class="pop"> -->
        <div class="flex-container alignCntr"
           fxLayout="column"
           fxLayout.xs="column"
           fxLayout.sm="column"
           >
           <div class="flex-item " fxFlex="100%" fxFlex.xs="100%" fxFlex.sm="100%" class="block wtCls">
              <app-past-credential [userProfile]="cloneProfile"  (isPastAvail)="isPastAvailable($event)"  (onValidChange)="canUpdateChange($event)"></app-past-credential>
            </div>
              <div  class="flex-item" fxFlex="100%" fxFlex.xs="100%" fxFlex.sm="100%" class="block wtCls checkCls">
            <mat-checkbox   (change)="alternateCareer($event)">Do you have alternate<br> career preference? (Optional) </mat-checkbox>
        </div>
        <div class="flex-item" fxFlex="100%" fxFlex.xs="100%" fxFlex.sm="100%" class="block wtCls" *ngIf="alterCareer">
              <app-future-credential [userProfile]="cloneProfile" [isPast]="isPastAvail"></app-future-credential>
          </div>
        </div>
        <div class="footer-btn">
           <button  class="btn-2" mat-raised-button (click)="dialogRef.close()">Cancel</button>
            <button mat-raised-button color="primary" (click)="update()">Update</button>

</div>
</div>
    <app-progress-spinner [spinnerStatus]="isBusy"></app-progress-spinner>

`,
  styleUrls: ['./credentials-view.component.scss']
})
export class CredentialsEditDialog implements OnInit {

  cloneProfile: any;
  isOwnProfile: boolean;
  isValid: boolean= true;
  isBusy: boolean = false;
  isPastAvail: boolean = false;
  alterCareer:any;

  constructor(public dialogRef:MatDialogRef<any>,
              public ErrorshowService:ErrorshowService,
              private userService: UserServices,
              private associateService: AssociateServices,
              private snackBar:MatSnackBar ) { }

  ngOnInit(){

  }

  canUpdateChange(isValid: boolean){
    this.isValid = isValid;
  }


  isPastAvailable(isPastAvail : boolean){
    this.isPastAvail=isPastAvail;
  }

  alternateCareer(eve){
    // console.log("show the log",eve.checked)
    this.alterCareer=eve.checked;
  }

  update(){
    this.isBusy = true;
    if(this.isOwnProfile){
      this.userService.putUserProfile(this.cloneProfile).subscribe(
          (resp:any) => {
            this.isBusy = false;
            this.dialogRef.close(resp.user)
          },
          error => {
            this.isBusy = false;
            this.ErrorshowService.Showerror(error.status);
          }
      )
    }else{
      this.associateService.updateAssociateProfile(this.cloneProfile).subscribe(
          (resp:any) => {
            this.isBusy = false;
            this.dialogRef.close(resp.associate);
          },
          error => {
            this.isBusy= false;
            this.ErrorshowService.Showerror(error.status);
          }
      )
    }
  }

}

@Component({
  selector: 'app-credentials-view',
  templateUrl: './credentials-view.component.html',
  styleUrls: ['./credentials-view.component.scss']
})
export class CredentialsViewComponent {

  @Input()
  userProfile : any;
  @Input()
  isOwnProfile: boolean;
  @Input() profileCategory;
  dialogRef: MatDialogRef<CredentialsEditDialog>;

  @Input()
  public get isPastIndustryAvailable(): boolean{
    try{
      if(this.userProfile.past && this.userProfile.past.industry && this.userProfile.past.industry.length > 0){
        return  true;
      }else{
        return  false;
      }
    }catch( err){
      return false;
    }

  }

  public set isPastIndustryAvailable(value: boolean){
    //do nothing ... raj fix .. for aot
  }

  @Input()
  public get isFutureIndustryAvailable(): boolean{
    try{
      if(this.userProfile.future && this.userProfile.future.industry && this.userProfile.future.industry.length > 0){
        return  true;
      }else{
        return  false;
      }
    }catch( err){
      return false;
    }

  }
  public set isFutureIndustryAvailable(value: boolean){
    //do nothing ... raj fix .. for aot
  }

  @Input()
  public get isPastSubIndustryAvailable(): boolean{
    try{
      if(this.userProfile.past && this.userProfile.past.subIndustry && this.userProfile.past.subIndustry.length > 0){
        return  true;
      }else{
        return  false;
      }
    }catch( err){
      return false;
    }

  }
  public set isPastSubIndustryAvailable(value: boolean){
    //do nothing ... raj fix .. for aot
  }

  @Input()
  public get isFutureSubIndustryAvailable(): boolean{
    try{
      if(this.userProfile.future && this.userProfile.future.subIndustry && this.userProfile.future.subIndustry.length > 0){
        return  true;
      }else{
        return  false;
      }
    }catch( err){
      return false;
    }

  }
  public set isFutureSubIndustryAvailable(value: boolean){
    //do nothing ... raj fix .. for aot
  }

  @Input()
  public get isPastSubjectExpertiseAvailable(): boolean{
    try{
      if(this.userProfile.past && this.userProfile.past.subjectExpertise && this.userProfile.past.subjectExpertise.length > 0){
        return  true;
      }else{
        return  false;
      }
    }catch( err){
      return false;
    }

  }
  public set isPastSubjectExpertiseAvailable(value: boolean){
    //do nothing ... raj fix .. for aot
  }

  @Input()
  public get isFutureSubjectExpertiseAvailable(): boolean{
    try{
      if(this.userProfile.future && this.userProfile.future.subjectExpertise && this.userProfile.future.subjectExpertise.length > 0){
        return  true;
      }else{
        return  false;
      }
    }catch( err){
      return false;
    }

  }
  public set isFutureSubjectExpertiseAvailable(value: boolean){
    //do nothing ... raj fix .. for aot
  }

  @Input()
  public get isPastTalentAvailable(): boolean{
    try{
      if(this.userProfile.past && this.userProfile.past.talents && this.userProfile.past.talents.length > 0){
        return  true;
      }else{
        return  false;
      }
    }catch( err){
      return false;
    }

  }
  public set isPastTalentAvailable(value: boolean){
    //do nothing ... raj fix .. for aot
  }

  @Input()
  public get isFutureTalentAvailable(): boolean{
    try{
      if(this.userProfile.future && this.userProfile.future.talents && this.userProfile.future.talents.length > 0){
        return  true;
      }else{
        return  false;
      }
    }catch( err){
      return false;
    }

  }
  public set isFutureTalentAvailable(value: boolean){
    //do nothing ... raj fix .. for aot
  }

  @Input()
  public get isPastToolsAvailable(): boolean{
    try{
      if(this.userProfile.past && this.userProfile.past.tools && this.userProfile.past.tools.length > 0){
        return  true;
      }else{
        return  false;
      }
    }catch( err){
      return false;
    }

  }
  public set isPastToolsAvailable(value: boolean){
    //do nothing ... raj fix .. for aot
  }

  @Input()
  public get isFutureToolsAvailable(): boolean{
    try{
      if(this.userProfile.future && this.userProfile.future.tools &&  this.userProfile.future.tools.length > 0){
        return  true;
      }else{
        return  false;
      }
    }catch( err){
      return false;
    }

  }
  public set isFutureToolsAvailable(value: boolean){
    //do nothing ... raj fix .. for aot
  }

  @Input()
  public get isPastLanguagesAvailable(): boolean{
    try{
      if(this.userProfile.past && this.userProfile.past.spokenLanguages && this.userProfile.past.spokenLanguages.length > 0){
        return  true;
      }else{
        return  false;
      }
    }catch( err){
      return false;
    }

  }
  public set isPastLanguagesAvailable(value: boolean){
    //do nothing ... raj fix .. for aot
  }

  @Input()
  public get isFutureLanguagesAvailable(): boolean{
    try{
      if(this.userProfile.future.spokenLanguages.length > 0){
        return  true;
      }else{
        return  false;
      }
    }catch( err){
      return false;
    }

  }
  public set isFutureLanguagesAvailable(value: boolean){
    //do nothing ... raj fix .. for aot
  }


  constructor(public dialog:MatDialog, public vcr:ViewContainerRef)
  {
    // this.userProfile = SharedUserProfile.userProfile;
  }

  credentialEdit(){
    //for suggesstion user id
    if(this.profileCategory == 'user'){
      localStorage.setItem('libAddId',App.userId)
    }else {
      localStorage.setItem('libAddId',App.currentAssociateId)
    }
    const config = new MatDialogConfig();
    config.viewContainerRef=this.vcr;
    this.dialogRef = this.dialog.open(CredentialsEditDialog, config);
    this.dialogRef.componentInstance.cloneProfile = JSON.parse(JSON.stringify(this.userProfile));
    this.dialogRef.componentInstance.isOwnProfile = this.isOwnProfile;
    this.dialogRef.afterClosed().subscribe(
        result =>{
          if(result){
            this.userProfile = result;
          }
        }
    );
  }

}
