import { Component, OnInit ,ViewContainerRef, Input, Output, EventEmitter,ChangeDetectionStrategy} from '@angular/core';
import { UserServices } from 'src/app/data/service/user.services';
import { AssociateServices } from 'src/app/data/service/associate.services';
import { AvailabilityType } from 'src/app/data/service/DTOs/common';
import { MatDialogRef, MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorshowService } from '../../../../data/service/error_show.service';


@Component({
  selector: 'flag-edit-dialog',
  templateUrl:`./flag-edit.component.html`,
  styleUrls: ['./flags-view.component.scss'],
  changeDetection:ChangeDetectionStrategy.OnPush
})
export class FlagEditDialog {
  @Input()
  cloneProfile: any;
  @Input()
  isOwnProfile: boolean;
  isLocation:boolean=false;
  isBusy: boolean;

  constructor(public dialogRef:MatDialogRef<FlagEditDialog>,public ErrorshowService:ErrorshowService, private userService: UserServices, private associateService: AssociateServices,private snackBar:MatSnackBar) {

  }

  isCheckLocation(event){
    this.isLocation=event;
  }

  update(){
    this.isBusy = true;
    if(this.isOwnProfile){
      this.userService.putUserProfile(this.cloneProfile).subscribe(
        (resp:any) => {
          this.dialogRef.close(resp.user);
          this.isBusy =false;
        },
        error => {
          this.isBusy =false;
          this.ErrorshowService.Showerror(error.status);
        }
      )
    }else{
      this.associateService.updateAssociateProfile(this.cloneProfile).subscribe(
        (resp:any) => {
          this.isBusy =false;
          this.dialogRef.close(resp.associate);
        },
        error =>{
          this.isBusy =false;
          this.ErrorshowService.Showerror(error.status);
        }
      )
    }
  }

}

@Component({
  selector: 'app-flags-view',
  templateUrl: './flags-view.component.html',
  styleUrls: ['./flags-view.component.scss']
})
export class FlagsViewComponent implements OnInit {
  @Input()
  userProfile : any;
  @Input()
  isOwnProfile: boolean = true;

  dialogRef: MatDialogRef<FlagEditDialog>;

  constructor(public dialog:MatDialog, public vcr:ViewContainerRef) 
  { 
    //this.userProfile = SharedUserProfile.userProfile;
  }

  private fullImmediateFlag = 'assets/flag_new/F-Green.png';
  private fullAvailableFlag = 'assets/flag_new/F-Yellow.png';
  private fullNotAvailableFlag = 'assets/flag_new/F-Red.png';

  private partImmediateFlag = 'assets/flag_new/P-Green.png';
  private partAvailableFlag = 'assets/flag_new/P-Yellow.png';
  private partNotAvailableFlag = 'assets/flag_new/P-Red.png';

  private freeLanceImmediateFlag = 'assets/flag_new/FL-Green.png';
  private freeLanceAvailableFlag = 'assets/flag_new/FL-Yellow.png';
  private freeLanceNotAvailableFlag = 'assets/flag_new/FL-Red.png';

  private _fullTimeImg: string;
  @Input()
  public get fullTimeImg(): string{
    if(this.userProfile.flag && this.userProfile.flag.full){
      return this._fullTimeImg = (this.userProfile.flag.full == AvailabilityType.immediate)? this.fullImmediateFlag: ((this.userProfile.flag.full == AvailabilityType.available)? this.fullAvailableFlag: this.fullNotAvailableFlag);
    }else{
      return;
    }
  }
  public set fullTimeImg(value: string){
    this._fullTimeImg = value;
  }

  private _partTimeImg: string;
  @Input()
  public get partTimeImg(): string{
    if(this.userProfile.flag && this.userProfile.flag.part){    
      return this._partTimeImg = (this.userProfile.flag.part == AvailabilityType.immediate)? this.partImmediateFlag: ((this.userProfile.flag.part == AvailabilityType.available)? this.partAvailableFlag: this.partNotAvailableFlag);
    }else{
      return;
    }
  }

  public set partTimeImg (value: string){
    this._partTimeImg = value;
  }

  private _freelanceImg: string;
  @Input()
  public get freelanceImg(): string{
    if(this.userProfile.flag && this.userProfile.flag.freelance){        
      return this._freelanceImg = (this.userProfile.flag.freelance == AvailabilityType.immediate)? this.freeLanceImmediateFlag: ((this.userProfile.flag.freelance == AvailabilityType.available)? this.freeLanceAvailableFlag: this.freeLanceNotAvailableFlag);
    }else{
      return;
    }
  }

  public set freelanceImg(value: string){
    this._freelanceImg = value;
  }

  canShowFullTimeImg: boolean = true;
  canShowPartTimeImg: boolean = true;
  canShowFreelanceImg: boolean = true;

  @Output() onProfileUpdate = new EventEmitter<any>();


  ngOnInit() {
   
  }

  FlagEdit() {
    const config = new MatDialogConfig();
    config.viewContainerRef=this.vcr;
    this.dialogRef = this.dialog.open(FlagEditDialog, config);
    if(!this.userProfile.flag){
      this.userProfile.flag={
        "freelance": "",
        "full": "",
        "part": ""
      }
    }
    this.dialogRef.componentInstance.cloneProfile = JSON.parse(JSON.stringify(this.userProfile));
    // console.log("clone profile",JSON.parse(JSON.stringify(this.userProfile)));
    this.dialogRef.componentInstance.isOwnProfile = this.isOwnProfile;
    this.dialogRef.afterClosed().subscribe(
      result=>{

        if(result){
          this.userProfile = result;
          this.onProfileUpdate.emit(this.userProfile);
        }
        this.dialogRef = null;
      }
    )
  }

}
