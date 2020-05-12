import {Component, OnInit, ViewContainerRef} from '@angular/core';
import {MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import {RequestContactDetailPopupComponent} from "../request-contact-detail-popup/request-contact-detail-popup.component";
//import {ViewConversationPopupComponent} from "../view-conversation-popup/view-conversation-popup.component";
import {UserDetail} from "src/app/data/service/DTOs/search"
import {App} from "src/app/app.common"
import {AvailabilityType} from "src/app/data/service/DTOs/common";
import * as moment from 'moment';
//import { Transition, StateService } from "ui-router-ng2"
import {Utils} from "src/app/utils/Utils";
import {SearchServices} from 'src/app/data/service/search.services'
import {ErrorshowService} from "src/app/data/service/error_show.service";
import { ViewConversationPopupComponent } from '../view-conversation-popup/view-conversation-popup.component';


@Component({
  selector: 'app-search-candidate-profile',
  templateUrl: './search-candidate-profile.component.html',
  // styleUrls: ['./search-candidate-profile.component.scss','../../../assets/bootstrap/bootstrap.css', '../../../assets/base/wave3.scss']
  styleUrls: ['./search-candidate-profile.component.scss']

})
export class SearchCandidateProfileComponent implements OnInit {
  public contacted:boolean = false;
  public showText:boolean = false;
  public dialogRef: MatDialogRef<any>;
  public bcums: Array<any> = [];
  userDetails:UserDetail;
  paramObj:any;
  isShowPublic:boolean = false;
  userIDArr:Array<any> = [];
  isNewSearch:boolean;
  isCredFuture:boolean=true;
  public isBusy = false;

  constructor(public dialog: MatDialog, public vcr: ViewContainerRef,
    //private trans: Transition, 
    private searchService: SearchServices, private errorShowService: ErrorshowService) {
    if(App.isNewSearch == '1'){
      this.isNewSearch=false;
    }else {
      this.isNewSearch=true;
    }

    if(App.selectedUserData){
      this.userDetails = JSON.parse(App.selectedUserData);
    }
    if(App.isCredential == 'PAST'){
      this.isCredFuture=false;
    }else {
      this.isCredFuture=true;
    }
  }

  ngOnInit() {
    if(document.URL.includes("/candidate-profile-blank")){
      setTimeout(() => {
        if(document.getElementById("BreadCrumbShowOne") || document.getElementById('BreadCrumbShowTwo')){
          document.getElementById("BreadCrumbShowOne").style.pointerEvents = "none";
          document.getElementById('BreadCrumbShowTwo').style.pointerEvents = "none";
        }
      },1000),

    //   (function (global) { 

    //     if(typeof (global) === "undefined") {
    //         throw new Error("window is undefined");
    //     }
    
    //     var _hash = "!";
    //     var noBackPlease = function () {
    //         global.location.href += "#";
    
    //         // making sure we have the fruit available for juice (^__^)
    //         global.setTimeout(function () {
    //             global.location.href += "!";
    //         }, 50);
    //     };
    
    //     global.onhashchange = function () {
    //         if (global.location.hash !== _hash) {
    //             global.location.hash = _hash;
    //         }
    //     };
    
    //     global.onload = function () {            
    //         noBackPlease();
    
                  
    //     }
    
    // })(window);
    
    // window.onbeforeunload = function() { return "Your work will be lost."; };
      history.pushState(null, document.title, location.href);
      window.addEventListener('popstate', function (event)
      {
        history.pushState(null, document.title, location.href);
      });
      // window.location.hash="no-back-button";
      // window.location.hash="Again-No-back-button";//again because google chrome don't insert first hash into history
      // window.onhashchange=function(){window.location.hash="no-back-button";}
    }
  }

  bcumfun(s){
  }
  sendRequest(userDetails){
    if(App.isRequestSent){
      this.sendContactRequest(userDetails);
    }else{
      this.requestContactPopup(userDetails);
    }
  }


  sendContactRequest(userDetails){
    var searchRequestResult = JSON.parse(App.searchResultData);
    console.log(searchRequestResult,"searchRequestResultsearchRequestResult")
    var requestContact = {
      searchId : App.searchId,
      companyId : searchRequestResult.searchData.searchForId
    };

    this.isBusy = true;
    Utils.cleanObject(requestContact);
    this.searchService.RequestContactDetail(requestContact, userDetails.id).subscribe(
        resp =>{
          this.isBusy = false;
          this.userDetails.isRequested = true;
        },
        error =>{
          this.isBusy = false;
          this.errorShowService.Showerror(error.status);
        }
    )
  }


  requestContactPopup(userDetails): void {
    const config = new MatDialogConfig();
    config.viewContainerRef = this.vcr;
    this.dialogRef = this.dialog.open(RequestContactDetailPopupComponent, config);
    this.dialogRef.componentInstance.selectedUserId = userDetails.id;
    this.dialogRef.afterClosed().subscribe(
        result=>{
          if(result){
            this.isShowPublic = true;
          }
          this.dialogRef = null;
        }
    )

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
  public get fullTimeImg(): string{
    if(this.userDetails.flag && this.userDetails.flag.full){
      return this._fullTimeImg = (this.userDetails.flag.full == AvailabilityType.immediate)? this.fullImmediateFlag: ((this.userDetails.flag.full == AvailabilityType.available)? this.fullAvailableFlag: this.fullNotAvailableFlag);
    }else{
      return;
    }
  }

  private _partTimeImg: string;
  public get partTimeImg(): string{
    if(this.userDetails.flag && this.userDetails.flag.part){
      return this._partTimeImg = (this.userDetails.flag.part == AvailabilityType.immediate)? this.partImmediateFlag: ((this.userDetails.flag.part == AvailabilityType.available)? this.partAvailableFlag: this.partNotAvailableFlag);
    }else{
      return;
    }
  }

  private _freelanceImg: string;
  public get freelanceImg(): string{
    if(this.userDetails.flag && this.userDetails.flag.freelance){
      return this._freelanceImg = (this.userDetails.flag.freelance == AvailabilityType.immediate)? this.freeLanceImmediateFlag: ((this.userDetails.flag.freelance == AvailabilityType.available)? this.freeLanceAvailableFlag: this.freeLanceNotAvailableFlag);
    }else{
      return;
    }
  }

  private _dateOfBirth :string;
  public get dateOfBirth() : string{
    if(this.userDetails && this.userDetails.dob){
      return this._dateOfBirth = this.userDetails.dob;
    }
  }

  getAge(dob){
    return moment().diff(dob,'years',false);
  }


  getRoundNumber(num){
    return Math.round(num);
  }

  viewConversation(): void {
    const config = new MatDialogConfig();
    config.viewContainerRef = this.vcr;
    this.dialogRef = this.dialog.open(ViewConversationPopupComponent, config);
    this.dialogRef.componentInstance.userId=this.userDetails.id;
    this.dialogRef.afterClosed().subscribe(
        result=>{
          if(result){
          }
          this.dialogRef = null;
        }
    )
  }
  


}