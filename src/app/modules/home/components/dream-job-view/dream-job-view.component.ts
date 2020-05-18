import { Component,ViewContainerRef, OnInit, Input} from '@angular/core';
import { UserServices } from 'src/app/data/service/user.services';
import { AssociateServices } from 'src/app/data/service/associate.services';
import { App } from 'src/app/app.common';
import { MatDialogRef, MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorshowService } from '../../../../data/service/error_show.service';

@Component({
  selector: 'dream-edit-dialog',
  template:`
<div class="EditDream">
      <span class="commonCloseBtn" (click)="dialogRef.close()">
      <i class="fa fa-times-circle" aria-hidden="true">
      <img class='closeIcon' src="../../../../../assets/images/download.png" alt="">
      </i>
</span>
<app-dream-credential [userProfile]="cloneProfile"></app-dream-credential>
 <div class="footer-btn">
    <div class="btn2-msg btn-2 posRel">
    <button mat-raised-button (click)="dialogRef.close()">Cancel</button>
    </div>
    <div class="btn1-msg">
    <button mat-raised-button color="primary" (click)="update()">Update</button>
    </div>
</div>
    </div>
    <app-progress-spinner [spinnerStatus]="isBusy"></app-progress-spinner>

    `,
  styleUrls: ['./dream-job-view.component.scss']
})
export class DreamEditDialog {
  
  cloneProfile: any;
  isOwnProfile: boolean;  
  isBusy: boolean;

  constructor(public dialogRef:MatDialogRef<any>,
              public ErrorshowService:ErrorshowService,
              private userService: UserServices ,
              private associateService: AssociateServices,
              // private router: UIRouter,
              private snackBar:MatSnackBar ) { }

  update(){
    this.isBusy = true;
    if(this.isOwnProfile){

      this.userService.putUserProfile(this.cloneProfile).subscribe(
        (resp:any) => {
          this.dialogRef.close(resp.user)
          this.isBusy = false;
        },
        error => {
          this.isBusy = false;          
          this.ErrorshowService.Showerror(error.status);
        }
      )
    }else{
      this.associateService.updateAssociateProfile(this.cloneProfile).subscribe(
        (resp:any) => {
          this.dialogRef.close(resp.associate);
          this.isBusy = false;          
        },
        error =>{
          this.isBusy = false;
          this.ErrorshowService.Showerror(error.status);
        }
      )
    }
  }

}

@Component({
  selector: 'app-dream-job-view',
  templateUrl: './dream-job-view.component.html',
  styleUrls: ['./dream-job-view.component.scss']
})
export class DreamJobViewComponent implements OnInit{

  @Input()
  userProfile: any;
  @Input()
  isOwnProfile: boolean = true;
  @Input() profileCategory;


  dialogRef: MatDialogRef<DreamEditDialog>;

  @Input()
  public get isPassionateSubjectAvailable():boolean{
    if(this.userProfile.dreamJob && this.userProfile.dreamJob.passionateSubject && this.userProfile.dreamJob.passionateSubject.length > 0){
      return true;
    }else{
      return false;
    }
  }
  public set isPassionateSubjectAvailable(value: boolean){
    //do nothing ... raj fix .. for aot
  }


  @Input()
  public get isSocialIssuesAvailable():boolean{
    if(this.userProfile.dreamJob && this.userProfile.dreamJob.socialIssues && this.userProfile.dreamJob.socialIssues.length > 0){
      return true;
    }else{
      return false;
    }
  }
  public set isSocialIssuesAvailable(value: boolean){
    //do nothing ... raj fix .. for aot
  }


  @Input()
  public get isPassionateWorkAvailable():boolean{
    if(this.userProfile.dreamJob && this.userProfile.dreamJob.passionateWork && this.userProfile.dreamJob.passionateWork.length > 0){
      return true;
    }else{
      return false;
    }
  }
  public set isPassionateWorkAvailable(value: boolean){
    //do nothing ... raj fix .. for aot
  }

  constructor(public dialog:MatDialog, public vcr:ViewContainerRef) 
  { 
  }

  ngOnInit(){
  }

  DreamEdit(){
    if(this.profileCategory == 'user'){
      localStorage.setItem('libAddId',App.userId)
    }else {
      localStorage.setItem('libAddId',App.currentAssociateId)
    }
    const config = new MatDialogConfig();
    config.viewContainerRef=this.vcr;
    this.dialogRef = this.dialog.open(DreamEditDialog, config);
    this.dialogRef.componentInstance.cloneProfile = JSON.parse(JSON.stringify(this.userProfile));
    this.dialogRef.componentInstance.isOwnProfile = this.isOwnProfile;
    this.dialogRef.afterClosed().subscribe(
      result => {
        if(result){
          this.userProfile = result;
        }
        this.dialogRef = null;
      }
    )
  }

}
