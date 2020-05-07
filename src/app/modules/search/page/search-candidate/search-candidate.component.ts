import {Component, OnInit, ViewContainerRef, ViewChild, OnDestroy} from '@angular/core';
import {MdDialog, MdDialogConfig, MdDialogRef } from '@angular/material';
import {AssignHRComponent} from "../../shared/assign-hr/assign-hr.component";

import {SearchRequest, SearchResultRequest} from '../../services/DTOs/search'
import { AssignedTo} from '../../services/DTOs/common'
import { SearchServices } from '../../services/search.services'
import { MESSAGES, snakBarTimeOut} from '../../app.constants';
import {MdSnackBar} from '@angular/material';
import {UIRouter} from "ui-router-ng2";
import { Transition, StateService } from "ui-router-ng2";
import {Utils} from "../../utils/Utils";
import {App} from '../../app.common'
import {PreciseFilterComponent} from "../../shared/precise-filter/precise-filter.component";
import {StandardSearchComponent} from "../../shared/standard-search/standard-search.component";
import {searchListParam} from "../../services/DTOs/search-list";
import {ErrorshowService} from "../../services/error_show.service";
import {ifTrue} from "codelyzer/util/function";
// import {validate} from "codelyzer/walkerFactory/walkerFn";
declare var $:any;
@Component({
  selector: 'app-search-candidate',
  templateUrl: './search-candidate.component.html',
  styleUrls: ['./search-candidate.component.scss']
})
export class SearchCandidateComponent implements OnInit,OnDestroy {

  state: StateService;
  searchParams: SearchRequest;
  canShowAssignRecruiter : boolean = false;
  isBusy : boolean = false;
  isShowAllButton : boolean =true;
  isValidName:any;
  isValidId:any;
  isValid: boolean=true;
  paramObj:any;

  isValidSearchName:boolean;
  isValidSearchId:boolean;
  isValidCredentials:boolean;
  isNewSearchValue:string='2';
  oldFileName:string;
  isAdminStr:string;
  isRecruiterStr:string;
  isHiringManagerStr:string;

  isAdmin:boolean=false;
  isRecruiter:boolean=false;
  isHiringManager:boolean=false;
  isRAdmin:boolean;
  isHRAdmin:boolean=true;
  masterAdmin:boolean=false;

  dialogRef: MdDialogRef<AssignHRComponent>;

  constructor(private trans: Transition,
    public ErrorshowService:ErrorshowService,
    public dialog: MdDialog,
    public vcr: ViewContainerRef,
    private searchService: SearchServices,
    private router: UIRouter,
    private stateService:StateService,
    private snackBar:MdSnackBar
  ) {

    this.searchParams = new SearchRequest();
    this.state = stateService;
    this.paramObj = trans.params();
    if(App.isRecruiter || App.isHiringManager && App.isAdmin != '' && App.isAdmin != 'true'){
      this.masterAdmin = true;
    }else {
      this.masterAdmin = false;
    }
    if(App.isRecruiter == 'true'){
      this.isRecruiter = true;
    }else {
      this.isRecruiter = false;
    }

    if(App.isHiringManager == 'true' || App.isHiringManager == "true"){
      this.isHiringManager = true;
    }else {
      this.isHiringManager = false;
    }

    if(App.isRecruiter == 'true' && App.isAdmin == 'true'){
      this.isRAdmin = false;
      this.isRecruiter = false;
    }else {
      this.isRAdmin = true;
    }
    if(App.isHiringManager == 'true' && App.isAdmin == 'true'){
      this.isHiringManager=false;
      this.isHRAdmin = false;
    }else {
      this.isHRAdmin = true;
    }

    if(App.searchEditParam){
      var searchObj = JSON.parse(App.searchEditParam);
    }
    if(searchObj){
      this.searchParams = this.checkObj(searchObj);
      this.oldFileName=this.searchParams.searchName;
      if(this.searchParams.status == 'ACTIVE' || this.searchParams.status == 'COMPLETE'){
        this.searchParams.searchName = '';
      }

      if(this.searchParams.searchForId && this.searchParams.searchName){
        this.isShowAllButton=false;
      }
      this.checkIsValid();
    }
  }

  checkIsValid(){
    let keys = Object.keys(this.searchParams.credentials);
    let validInputCount = 0;
    keys.forEach(element => {
      if(this.searchParams.credentials[element].length > 0){
        validInputCount++;
      }
    });

    if (validInputCount >= 2 ) {
      this.isValid= false;
    } else {
      this.isValid = true;
    }
  }
  checkObj(obj : any): SearchRequest {
    let so = new SearchRequest();
    for(var prop in obj){
      so[prop] = obj[prop];
    }
    return so;
  }

  ngOnInit() {
    if(App.searchResultData){
      this.searchParams = JSON.parse(App.searchResultData).searchData;
      //isValid has to set true, it is change when the tags are selected manually, if it not selected then
      // the canupdateChange fn will not be called so isValid key is changed into valid data manually here
      this.isValid = false;
    }
  }

  @ViewChild(PreciseFilterComponent) public preciseFilter : PreciseFilterComponent;
  @ViewChild(StandardSearchComponent) public standardSearch : StandardSearchComponent;

  onSearchForSelected(searchFor: any){
    if(searchFor && (searchFor.category == "COMPANY")){
      this.canShowAssignRecruiter = true;
    }else{
      this.canShowAssignRecruiter = false;
      this.searchParams.assignedTo = null;
    }
  }

  canUpdateChange(isValid: boolean){
    this.isValid = isValid;
  }

  isShowAllBtn1(isValidName:any){
    this.isValidName=isValidName;
    this.isCheckShowBtn();
    if(this.isValidName && this.searchParams.searchForId){
      this.isShowAllButton=false;
    }else {
      this.isShowAllButton=true;
    }
  }
  ngOnDestroy(){
    localStorage.removeItem('isAdmin')
    localStorage.removeItem('isRecruiter')
    localStorage.removeItem('isHiringManager')
    App.isAdmin='';
    App.isHiringManager='';
    App.isRecruiter='';
  }

  isShowAllBtn(isValidId : any){
    this.isValidId=isValidId;
    this.isCheckShowBtn();
    if(this.isValidId && this.searchParams.searchName){
      this.isShowAllButton=false;
    }else {
      this.isShowAllButton=true;
    }
  }

  isCheckShowBtn(){
    if(this.isValidName && this.isValidId){
      this.isShowAllButton=false;
    }else {
      this.isShowAllButton=true;
    }
  }

  saveAsDraft(){
    if(this.isRecruiter || this.isHiringManager &&  this.isRAdmin){
      this.snackBar.open(MESSAGES.msg.ERR57, null, {duration: snakBarTimeOut});
      return;
    }else {
      if(this.searchParams.searchForId && this.searchParams.searchName && this.searchParams.id){
        this.isValidSearchId = false;
        this.isValidSearchName = false;
        //this.preciseFilter.searchGender();
        this.isBusy = true;
        var params = JSON.parse(JSON.stringify(this.searchParams));
        //Utils.cleanObject(params);
        this.searchService.saveSearchEdit(params,App.searchId).subscribe(
            resp => {
              this.isBusy = false;
              this.state.go("app.CredaitHome.profilePage");
            },
            error => {
              this.isBusy = false;
              this.ErrorshowService.Showerror(error.status);
            }
        )
      }
      else if(this.searchParams.searchForId && this.searchParams.searchName && !this.searchParams.id){
        this.isValidSearchId=false;
        this.isValidSearchName=false;
        // this.preciseFilter.searchGender();
        this.searchParams.status='';
        this.searchParams.id='';
        this.isBusy = true;
        var params = JSON.parse(JSON.stringify(this.searchParams));
        Utils.cleanObject(params);
        this.searchService.saveSearch(params).subscribe(
            resp => {
              this.state.go("app.CredaitHome.profilePage");
              this.snackBar.open(MESSAGES.msg["ALERT33"],null,{duration : snakBarTimeOut})
              this.isBusy = false;
            },
            error => {
              this.isBusy = false;
              this.ErrorshowService.Showerror(error.status);
            }
        )
      }
      else {
        if(!this.searchParams.searchForId || this.searchParams.searchForId == ''){
          this.isValidSearchId=true;
        }else {
          this.isValidSearchId=false;
        }
        if(!this.searchParams.searchName || this.searchParams.searchName == ''){
          this.isValidSearchName=true;
        }else {
          this.isValidSearchName=false;
        }
        // this.standardSearch.isCheckValidation();
        $(window).scrollTop(0);
        // this.snackBar.open("Fill Mandatory Fields", null,  { duration: snakBarTimeOut });
      }
    }
  }

  showResults(){
    if(this.searchParams.searchForId && this.searchParams.searchName && !this.isValid && this.searchParams.searchToken) {
      this.isValidSearchId=false;
      this.isValidSearchName=false;
      this.isValidCredentials=false;
      this.isBusy = true;
      let rootSearchRequest = new SearchResultRequest();
      // this.preciseFilter.searchGender();
      if(this.searchParams.id && (this.searchParams.status == "DRAFT" )){
        App.searchId = this.searchParams.id;
        rootSearchRequest.isNewCreatedSearch = false;
        rootSearchRequest.isAnyChangeinOldSearch = true;
      }else{
        this.searchParams.id = '';
        App.searchId = '';
        this.searchParams.status='';
        rootSearchRequest.isNewCreatedSearch = true;
        rootSearchRequest.isAnyChangeinOldSearch = false;
      }
      rootSearchRequest.searchToken = this.searchParams.searchToken;
      delete this.searchParams.searchToken;
      rootSearchRequest.searchData = this.searchParams;
      App.searchResultData = JSON.stringify(rootSearchRequest);
      App.isCredential=rootSearchRequest.searchData.prioritizeBy;
      App.isNewSearch=this.isNewSearchValue;
      this.router.stateService.go('app.SearchResultComponent');
    }else {
      if(!this.searchParams.searchForId || this.searchParams.searchForId == ''){
        this.isValidSearchId=true;
      }else {
        this.isValidSearchId=false;
      }
      if(!this.searchParams.searchName || this.searchParams.searchName == ''){
        this.isValidSearchName=true;
      }else {
        this.isValidSearchName=false;
      }
      if(this.isValid){
        this.isValidCredentials=true;
      }else {
        this.isValidCredentials=false;
      }

      if(this.searchParams.credentials.talents.length > 0 && this.searchParams.searchForId && this.searchParams.searchName && !this.searchParams.searchToken){
        this.snackBar.open("Please buy a search token or activate a purchased token.", null, {duration: snakBarTimeOut});
        //this result btn click not set the search token that time call the popup fun in standard search compenent page 
        this.standardSearch.OnClosed()
      }
      // this.standardSearch.isCheckValidation();
      $(window).scrollTop(0);
      // this.snackBar.open("Fill Mandatory Fields", null,  { duration: snakBarTimeOut });
    }

  }

  assignAndCompleteSearch(recruiter: any){
  
    if(this.searchParams.searchForId && this.searchParams.searchName  ){
      if(this.searchParams.recruiterDetails ){
        this.searchParams.recruiterDetails = [];
      }
      this.searchParams.recruiterDetails.push( { recruiterId: recruiter.id, status: 'ASSIGN', isAdmin: recruiter.isAdmin  });
      this.searchParams.assignedTo =  new AssignedTo();
      this.searchParams.assignedTo.id = recruiter.id;
      //Need to check whether to send name object in AssignedTo object.

      this.isValidSearchId=false;
      this.isValidSearchName=false;
      // this.preciseFilter.searchGender();
      this.isBusy = true;
      var params = JSON.parse(JSON.stringify(this.searchParams));
      Utils.cleanObject(params);
      this.searchService.saveSearch(params).subscribe(
          resp => {
            this.isBusy = false;
            this.snackBar.open(MESSAGES.msg.ERR55, null, {duration: snakBarTimeOut});
            this.state.go("app.CredaitHome.profilePage");
          },
          error => {
            this.isBusy = false;
            this.ErrorshowService.Showerror(error.status);
          }
      )
    }else {

    }

  }

  assignHRList(){
    if(this.isRecruiter){
      this.snackBar.open(MESSAGES.msg.ERR57, null, {duration: snakBarTimeOut});
      return;
    }else {
      if(this.searchParams.searchForId && this.searchParams.searchName && !this.isValid){
        this.isValidSearchName=false;
        const config = new MdDialogConfig();
        config.viewContainerRef = this.vcr;
        this.dialogRef = this.dialog.open(AssignHRComponent, config);
        this.dialogRef.componentInstance.companyId = this.searchParams.searchForId;
        this.dialogRef.componentInstance.masterAdmin = this.masterAdmin;
        this.dialogRef.afterClosed().subscribe(result => {
          if(result){
            // this.searchParams.
            this.assignAndCompleteSearch(result);
          }
          this.dialogRef = null;
        });
      }else {
        if(!this.searchParams.searchForId || this.searchParams.searchForId == ''){
          this.isValidSearchId=true;
        }else {
          this.isValidSearchId=false;
        }
        if(!this.searchParams.searchName || this.searchParams.searchName == ''){
          this.isValidSearchName=true;
        }else {
          this.isValidSearchName=false;
        }
        if(this.isValid){
          this.isValidCredentials=true;
        }else {
          this.isValidCredentials=false;
        }
        // this.standardSearch.isCheckValidation();
        $(window).scrollTop(0);
        // if(!this.searchParams.searchName || this.searchParams.searchName == ''){
        //   this.isValidSearchName=true;
        // }else {
        //   this.isValidSearchName=false;
        // }
        // this.snackBar.open("Search file name is Mandatory", null,  { duration: snakBarTimeOut });
      }
    }
  }

}