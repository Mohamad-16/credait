import {Component, OnInit, ViewChild, ViewContainerRef} from '@angular/core';
import { Associate, AssociateProfile } from 'src/app/data/service/DTOs/associate';
import { UserProfile } from 'src/app/data/service/DTOs/profile';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';
import { ProfileEditDialog } from '../../components/profile-view/profile-view.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserServices } from 'src/app/data/service/user.services';
import { CredaitInboxSerivces } from 'src/app/data/service/credait-inbox-service';
import { observableServices } from 'src/app/data/service/observables.services';
import { App } from 'src/app/app.common';
import { ValidationHelper } from 'src/app/utils/validation-helper';
import { Flag, DreamJob, Past, Future } from 'src/app/data/service/DTOs/common';
import { MESSAGES, snakBarTimeOut } from 'src/app/app.constants';
import { ErrorshowService } from '../../../../data/service/error_show.service';
import { ConfirmDialogService } from 'src/app/data/service/confirm-dialog.service';
import { AssociateServices } from '../../../../data/service/associate.services';
import { Router } from '@angular/router';

@Component({
  selector: 'app-associate-profile',
  templateUrl: './associate-profile.component.html',
  styleUrls: ['./associate-profile.component.scss']
})
export class AssociateProfileComponent implements OnInit {
  filterBy:string='';
  sortBy:string='';
  isBusy:boolean;
  isAddEnabled:boolean=false;

  //raj fix
  registrationSpinner:boolean = false;
  
    associatesNames: Array<string>;
  selectedAssociateName: string;

  rawAssociateList: Array<Associate>;
  associateList: Array<Associate> = [];
  selectedAssociate: Associate;

  selectedAssociateProfile: AssociateProfile;
  // state: StateService;
  canShowGrid: boolean = true;
  isSelected: boolean = false;
  isShowAssociateProfile:boolean;
  public userProfile: UserProfile;
  dialogRef : MatDialogRef<ProfileEditDialog>;


  searchText: string;

  constructor( private associateService: AssociateServices,
               public ErrorshowService:ErrorshowService,
              //  private router: UIRouter,
              private route:Router,
               private snackBar:MatSnackBar,
               public vcr: ViewContainerRef,
               private userService : UserServices ,
               private credaitInboxServices : CredaitInboxSerivces,
               private observableService : observableServices,
               public dialog:MatDialog,
              //  private trans: Transition,
               private dialogsService: ConfirmDialogService)
  {
    this.isBusy=true;
    // this.state = this.trans.router.stateService;
    this.getAssociateList();
    this.getUserProfile();
  }

  ngOnInit() {
  }


  getUserProfile(){
    this.userService.getUserProfile().subscribe(
        (resp:any) => {
          this.userProfile = resp.user;
          this.isBusy = false;
        },
        error => {
          this.isBusy = false;
          this.ErrorshowService.Showerror(error.status);
        }
    )
  }



  getAssociateList(){
    this.associateService.getAssociateList().subscribe(
        (resp:any) => {
          this.associateList = resp.data;
          this.rawAssociateList = JSON.parse(JSON.stringify(resp.data));
          this.associatesNames = this.getAssociatesNames();
          this.setAssociateProfileIfSelected();
          this.isBusy=false;
        },
        error => {
          this.isBusy=false;
          if(error.status == 419) {
            this.isAddEnabled=true;
          }
          this.ErrorshowService.Showerror(error.status);
        }
    );
  }

  setAssociateProfileIfSelected(){
    if(App.currentAssociateId){
      this.associateSelected(App.currentAssociateId);
    }else {
      //Empty
    }
  }

  filter(){
    let results: Array<Associate>;

    if(ValidationHelper.isNullOrEmpty(this.filterBy) && ValidationHelper.isNullOrEmpty(this.searchText) ){
      this.associateList = JSON.parse(JSON.stringify(this.rawAssociateList));
      return;
    }

    if(this.filterBy != 'All'){
      results = this.rawAssociateList.filter( ass => (ass.relation.toLowerCase() == this.filterBy.toLowerCase()));
    }else{
      results = JSON.parse(JSON.stringify(this.rawAssociateList));
    }

    if(this.searchText){
      if(this.filterBy){
        results = results.filter(ass => this.getFullName(ass).toLowerCase().includes(this.searchText.toLowerCase()));
      }else{
        results = this.rawAssociateList.filter(ass => this.getFullName(ass).toLowerCase().includes(this.searchText.toLowerCase()));
      }
    }

    this.associateList = results;
  }

  getAssociatesNames():any{
    return this.associateList.map( ass => ass.name.firstName + ' '+ ass.name.lastName); //ass.name.firstName + ' '+ ass.name.lastName
  } 

  associateSelected(id: string): void{
    let selectedUser: Associate;
    if(id){
      selectedUser = this.rawAssociateList.find(ass => ass.id == id)
    }else{
      selectedUser = this.rawAssociateList.find(ass => this.getFullName(ass) == this.selectedAssociateName)
    }
    if(!selectedUser){
      return ;
    }
    App.currentAssociateId = selectedUser.id;
    this.selectedAssociateName = this.getFullName(selectedUser);
    this.isSelected = true;
    this.getAssociateData();
      this.credaitInboxServices.credaitCount(App.currentAssociateId ).subscribe(
          (resp:any) => {
              if(resp.inbox){
                  // context.inboxCount = resp.inbox.unreadCount || 0;

                  //observable
                  // console.log("main",resp.inbox.unreadCount);
                  // this.observableService.setCount(resp.inbox.unreadCount);
                  App.inboxCount = resp.inbox.unreadCount || '0';

              }
          },
          error => {
            App.inboxCount = '0';
              // console.log('This is a error from get count.');
          }
      );
  }

  getAssociateData(): void{
    this.isBusy = true;
    this.associateService.getAssociateProfile(App.currentAssociateId).subscribe(
        (resp:any) => {
          this.isBusy = false;
          this.selectedAssociateProfile = this.getAssociateProfile(resp.associate);
          this.canShowGrid = false;
        },
        error => {
          this.isBusy = false;
          this.ErrorshowService.Showerror(error.status);
        }
      )
  }

  onBackPressed(){
    this.selectedAssociateName = null;
    this.selectedAssociate= null;
    this.selectedAssociateProfile = null;
    this.isSelected = false;
    this.canShowGrid = true;
    this.searchText='';
    App.currentAssociateId = '';
    this.getAssociateList();
      this.observableService.setCount(0);
  }

  getAssociateProfile( profile : any): any{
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


  detachAssociate():void{
      this.dialogsService.confirm('Detach Associate', 'To detach this associate, ask the associate to use ‘forgot password’ option in the login screen', this.vcr).subscribe(
          res => {
              console.log('detach message')
          },
      error =>{

      });
    // let requestData = new DetachRequest();
    // if(this.userProfile.mbNo == this.selectedAssociateProfile.mbNo){
    //    const config = new MatDialogConfig();
    //     config.viewContainerRef=this.vcr;
    //     this.dialogRef = this.dialog.open(ProfileEditDialog, config);
    //     this.snackBar.open(MESSAGES.msg.ALERT19, null,  { duration: snakBarTimeOut});
    //     this.dialogRef.componentInstance.editableProfile = JSON.parse(JSON.stringify(this.selectedAssociateProfile));
    //     this.dialogRef.componentInstance.userProfile = this.selectedAssociateProfile;
    //     this.dialogRef.componentInstance.isOwnProfile = false;
    //     this.dialogRef.componentInstance.isDetachAssociate = true;
    //     this.dialogRef.afterClosed().subscribe(
    //         result => {
    //           if(result){
    //             this.userProfile = result;
    //             this.dialogsService
    //                 .confirm('Confirm Dialog', 'Are you sure you want to Detach this Associate?', this.vcr)
    //                 .subscribe(res => {
    //                   if(res){
    //                     this.isBusy = true;
    //                     // this.associateService.detachAssociate(App.currentAssociateId, requestData ).subscribe(
    //                     //     resp => {
    //                     //       this.isBusy = false;
    //                     //       this.state.go('login.Home');
    //                     //       this.snackBar.open(MESSAGES.msg.ERR45, null,  { duration: snakBarTimeOut});
    //                     //     },
    //                     //     error => {
    //                     //       this.isBusy = false;
    //                     //       this.ErrorshowService.Showerror(error.status);
    //                     //     }
    //                     // )
    //                   }
    //                   // console.log(res);
    //                 });
    //           }
    //           this.dialogRef = null;
    //         }
    //     )
    // }else {
    //   this.dialogsService
    //       .confirm('Confirm Dialog', 'Are you sure you want to Detach this Associate?', this.vcr)
    //       .subscribe(res => {
    //         if(res){
    //           this.isBusy = true;
    //           this.associateService.detachAssociate(App.currentAssociateId, requestData ).subscribe(
    //               resp => {
    //                 this.isBusy = false;
    //                 this.state.go('login.Home');
    //                 this.snackBar.open(MESSAGES.msg.ERR45, null,  { duration: snakBarTimeOut});
    //               },
    //               error => {
    //                 this.isBusy = false;
    //                 this.ErrorshowService.Showerror(error.status);
    //               }
    //           )
    //         }
    //         // console.log(res);
    //       });
    // }
  }

  deleteAssociate():void{
    this.dialogsService
        .confirm('Confirm Dialog', 'Are you sure you want to Delete this Associate?', this.vcr)
        .subscribe(res => {
          if(res){
            this.isBusy = true;
            this.associateService.deleteAssociate(App.currentAssociateId).subscribe(
                resp => {
                  var context = this;
                  // setTimeout(()=>{
                    context.isBusy = false;
                    // update the view and remove the deleted associate. 
                    context.rawAssociateList = context.rawAssociateList.filter( ass => ass.id != App.currentAssociateId);
                    context.associateList = JSON.parse(JSON.stringify(context.rawAssociateList));
                    context.associatesNames = context.getAssociatesNames();
                    context.onBackPressed();
                    context.snackBar.open(MESSAGES.msg.ERR46, null,  { duration: snakBarTimeOut});
                  // },
                  // 3000);
                  
                },
                error => {
                  this.isBusy = false;
                  this.ErrorshowService.Showerror(error.status);
                }
            )

          }
          // console.log(res);
        });
  }

  getFullName(ass : Associate): string{
    if(ass && ass.name){
      return ass.name.firstName +' '+ ass.name.lastName;
    }else{
      return;
    }
  }

  getAge(ass : Associate): string{
    if(ass && ass.dob) {
      var today = new Date();
      var birthDate = new Date(ass.dob);
      var age = today.getFullYear() - birthDate.getFullYear();
      var m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
          age--;
      }
      return age+'';
    }else{
      return '--';
    }
  }

  onProfileUpdate(profile: any){
    // this.selectedAssociate = this.associateList.find(ass => ass.id == profile.id);
    App.currentAssociateId = profile.id;
    //this.selectedAssociateName = this.getFullName(profile);// profile .id.companyName;
    var context = this;
    // setTimeout(function() {
      context.isBusy = true;
      context.getAssociateList();
    // }, 3000);
    
    // this.getAssociateData();
  }

  gotoAssociate(){
    this.route.navigate(['/home/associateReg'])
  }

}
