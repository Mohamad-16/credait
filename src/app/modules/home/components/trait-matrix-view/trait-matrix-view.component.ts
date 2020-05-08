import { Component, OnInit ,ViewContainerRef, Input} from '@angular/core';
import { UserServices } from 'src/app/data/service/user.services';
import { AssociateServices } from 'src/app/data/service/associate.services';
import { MatDialogRef, MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorshowService } from '../../../../data/service/error_show.service';
import { MESSAGES, snakBarTimeOut } from 'src/app/app.constants';
@Component({
  selector: 'credential-edit-dialog',
  template:`
<div class="EditTrait">
  <span class="commonCloseBtn" (click)="dialogRef.close()">

  <i class="fa fa-times-circle" aria-hidden="true" style="position:fixed">
            <img class='closeIcon' src="../../../../../assets/images/download.png" alt="">
          </i>
</span>
<app-trait-matrix [userProfile]="cloneProfile"></app-trait-matrix>
  <div class="footer-btn padCls">
    <div class="btn2-msg btn-2 rButton">
    <button mat-raised-button (click)="dialogRef.close()">Cancel</button>
    </div>
        <div class="btn1-msg">
    <button mat-raised-button color="primary" (click)="update()">Update</button>
    </div>
</div>
    </div>
    <app-progress-spinner [spinnerStatus]="isBusy"></app-progress-spinner>
`,
  styleUrls: ['./trait-matrix-view.component.scss']
})
export class TraitMatrixEditDialog {
  cloneProfile: any;
  isOwnProfile: boolean;
  isBusy: boolean;
  constructor(public dialogRef:MatDialogRef<any>,  public ErrorshowService:ErrorshowService, private userService: UserServices,private snackBar:MatSnackBar,  private associateService: AssociateServices ) { }

  update(){
    this.isBusy = true;
    if(this.isOwnProfile){
      this.userService.putUserProfile(this.cloneProfile).subscribe(
        (resp:any) => {
          this.dialogRef.close(resp.user);
          this.isBusy = false;
          this.snackBar.open(resp.message, null, {duration: snakBarTimeOut});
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
          this.snackBar.open(resp.message);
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
  selector: 'app-trait-matrix-view',
  templateUrl: './trait-matrix-view.component.html',
  styleUrls: ['./trait-matrix-view.component.scss']
})
export class TraitMatrixViewComponent implements OnInit {

  @Input()
  userProfile : any;
  @Input()
  isOwnProfile: boolean;
  dialogRef : MatDialogRef<TraitMatrixEditDialog>;
  
  constructor(public dialog:MatDialog, public vcr:ViewContainerRef) 
  { 
  }

  ngOnInit() {
  }

  TraitEdit(){
    const config = new MatDialogConfig();
    config.viewContainerRef=this.vcr;

    this.dialogRef = this.dialog.open(TraitMatrixEditDialog, config);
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
