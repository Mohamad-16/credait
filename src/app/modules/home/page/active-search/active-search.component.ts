import {Component, OnInit, ViewContainerRef, Input} from '@angular/core';
//import { Transition, StateService } from "ui-router-ng2"
import {ConfirmDialogService} from "src/app/data/service/confirm-dialog.service";
import {CredaitInboxSerivces} from "src/app/data/service/credait-inbox-service"
import {MESSAGES,snakBarTimeOut} from "src/app/app.constants";
import { MatDialog} from '@angular/material/dialog';
import {MatSnackBar} from '@angular/material/snack-bar';
import {CredaitInboxParam,CredaitInboxList} from 'src/app/data/service/DTOs/credait-inbox'
import {Utils} from "src/app/utils/Utils";
import * as moment from 'moment';
import {App} from "src/app/app.common";
import {AssociateServices} from "src/app/data/service/associate.services";
import {Associate} from "src/app/data/service/DTOs/associate";
import {Company} from "src/app/data/service/DTOs/company";
import {CompanyServices} from "src/app/data/service/company.services";
import {searchListParam,SearchListResult,SearchList} from "src/app/data/service/DTOs/search-list"
import {SearchServices} from "src/app/data/service/search.services"
import {Filter} from "src/app/data/service/DTOs/common";
import {ValidationHelper} from "src/app/utils/validation-helper";
import {ErrorshowService} from "src/app/data/service/error_show.service";
import { SearchResultRequest} from 'src/app/data/service/DTOs/search'
import { ActivatedRoute, Router } from '@angular/router';
var humanizeDuration = require('humanize-duration');
declare var $:any;

@Component({
  selector: 'app-active-search',
  templateUrl: './active-search.component.html',
  //styleUrls: ['./active-search.component.scss', '../../../assets/base/wave3.scss']
  styleUrls: ['./active-search.component.scss']
})
export class ActiveSearchComponent implements OnInit {

  //state: StateService;
  isShowFullDetailActive:boolean=false;
  isShowFullDetailCompleted:boolean=false;
  indexVal;
  public framework;
  isShowActiveParam:boolean=true;
  paramObj:any;
  paramId:string;
  isShowList:boolean=false;
  associateList: Array<Associate> = [];
  associatesNames: Array<string>;
  isBusy : boolean = false;
  selectedAssociateName : string;
  searchListParams = new searchListParam();
  public index : number =0;
  public limit : number =40;
  rawSearchListResult : SearchListResult;
  rawSearchListData : Array <SearchList>;
  rawSeachList : Array <SearchList>=[];
  searchFilter:string;
  isUpdating:boolean;
  selectedIndexVal = 1;
  isAssociatedSelect:boolean=false;
  isShowProfile:boolean=false;
  isNewSearchValue:string='1';

  @Input() isCompanyActive:boolean;

  @Input() isCompanySelected:boolean;
  companySelected : boolean =false;

  _selectedCompany : string;
  @Input()
  public set selectedCompany(v : string) {
    this._selectedCompany = v;
    if(this._selectedCompany){
      this.rawSeachList = [];
      this.searchList(false);
    }
  }
  public get selectedCompany() : string {
    return this._selectedCompany;
  }

  status:string='ACTIVE';

  rawFilter=    {
    "id":"",
    "type": "",
    "key": "",
    "range": {
      "from": "",
      "to": ""
    },
    "value": [
      {
      }
    ]
  };

  @Input() isOnClose;

  constructor(
      //private trans: Transition,
      private router:Router,
      private acRoute:ActivatedRoute,
      private snackBar:MatSnackBar,
      private associateService: AssociateServices,
      private companyService: CompanyServices,
      private SearchService : SearchServices,
      private dialogsService: ConfirmDialogService,
      public vcr: ViewContainerRef,
      public ErrorshowService:ErrorshowService,
      public dialog: MatDialog) {
         this.rawSeachList=[];
        //this.state = this.trans.router.stateService;
        //this.paramObj = trans.params();
        //this.paramId = this.paramObj.isCategory;
        this.paramId=this.acRoute.snapshot.params.isCategory;
        if(this.paramId == 'associate'){
          this.isShowList=true;
          this.getAssociateList();
        }
        if(this.paramId == 'associate' && App.currentAssociateId){
          this.isAssociatedSelect=true;
        }else {
          this.isAssociatedSelect=false;
        }
        if(App.currentCompanyId){
          this.companySelected =true;
        }else {
          this.companySelected=false;
        }
        if(this.paramId == 'profile' && App.userId){
          this.isShowProfile=true;
        }else {
          this.isShowProfile=false;
        }
        $(window).on('load', function(){
          this.rawSeachList=[];
        });
        if(!this.companySelected && this.paramId != 'associate'){
          console.log("const selected")
          this.searchList(true);
          this.onClose();
        }
  }


  onClose(){
    if(this.isOnClose == true){
      console.log("company selected");
      this.searchList(true);
    }
  }

  ngOnInit() {
  }

  selectedIndexValue($event) : any{
    let selectedIndex = $event;
    if(selectedIndex == 0){
      this.index =0;
      this.limit =25;
      this.status='DRAFT';
      this.rawSeachList=[];
      this.searchList(true);
    }
    if(selectedIndex == 1){
      this.index =0;
      this.limit =25;
      this.status='ACTIVE';
      this.rawSeachList=[];
      this.searchList(true);
    }
    if(selectedIndex == 2){
      this.index =0;
      this.limit =25;
      this.status='COMPLETED';
      this.rawSeachList=[];
      this.searchList(false);
    }
  }

  filterSearch(){
    if(ValidationHelper.isNullOrEmpty(this.searchFilter)){
      this.rawSeachList = JSON.parse(JSON.stringify(this.rawSearchListData));
      return;
    }
    let searchResults : Array <SearchList>=[];
    if(this.searchFilter){
      searchResults = this.rawSeachList.filter( SearchList => SearchList.searchName.toLowerCase().includes(this.searchFilter.toLowerCase()));
    }
    this.rawSeachList = searchResults;
  }

  searchList(isShow){
    if(isShow){
      this.isBusy=true;
    }else {
      this.isBusy=false;
    }
    this.searchListParams.index=this.index;
    this.searchListParams.limit=this.limit;
    this.searchListParams.filters=[];
    this.rawFilter.value=[];
    this.rawFilter.type="FIXED";
    this.rawFilter.key="searchForId";
    if(this.paramId == 'profile'){
      this.searchListParams.id = App.userId;
      this.rawFilter.value.push({type : "IN",value : App.userId});
    }
    else if(App.currentAssociateId && this.paramId == 'associate'){
      this.searchListParams.id = App.currentAssociateId;
        this.rawFilter.value.push({type : "IN",value : App.currentAssociateId});
    }
    else if(App.currentCompanyId){
      this.searchListParams.id = App.currentCompanyId;
      this.rawFilter.value.push({type : "IN",value : App.currentCompanyId});
    }else {
     return false;
    }
    this.searchListParams.filters.push(this.rawFilter);
    this.searchListParams.type=this.status;
    Utils.cleanObject(this.searchListParams);
    console.log("out",this.rawSeachList)
    this.SearchService.searchList(this.searchListParams).subscribe(
        (result:any) => {
          this.rawSearchListResult = result;
          var rawsearchList = this.rawSeachList.concat(this.rawSearchListResult.searchList);
          this.rawSeachList=rawsearchList;
          this.rawSearchListData = rawsearchList;
          this.isUpdating=false;
          this.isBusy=false;
        },
        error => {
          this.isBusy = false;
          this.ErrorshowService.Showerror(error.status);
        }
    )
  }

  onLoadMoreDraft(){
    this.index += this.limit;
    if( this.rawSearchListResult.total > this.index && !this.isUpdating){
      this.isUpdating = true;
      this.searchList(false);
    }
    else {
      // console.log("List OverFlow....Draft...!");
    }
  }

  onLoadMoreActive(){
    this.index += this.limit;
    if( this.rawSearchListResult.total > this.index && !this.isUpdating){
      this.isUpdating = true;
      this.searchList(false);
    }
  }

  onLoadMoreCompleted(){
    this.index += this.limit;
    if( this.rawSearchListResult.total > this.index && !this.isUpdating){
      this.isUpdating = true;
      this.searchList(false);
    }
  }

  isShowActiveDetails(id){
    this.indexVal=id;
    this.isShowFullDetailActive=!this.isShowFullDetailActive;
  }
  isShowCompletedDetails(id){
    this.indexVal=id;
    this.isShowFullDetailCompleted=!this.isShowFullDetailCompleted;
  }

  getAssociateList(){
    this.associateService.getAssociateList().subscribe(
        (resp:any) => {
          this.isBusy=false;
          this.associateList = resp.data;
          this.associatesNames = this.getAssociatesNames();
          this.setAssociateProfileIfSelected();
          this.isBusy=false;
        },
        error => {
          this.isBusy=false;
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

  getDataActive(date){
    //let fullDate = moment(dob).format('llll');
    return moment(date).format('DD MMM YYYY')
  }

  getEndTime(date){
    var expDate:any = moment(date);
    var da = new Date();
    var currDate:any = moment();
    var checkRefDate:any = moment(expDate,"YYYY-MM-DDT23:59:59.999Z");
    // var currDate:any = moment({ year: currDateTime.year(), month: currDateTime.month(), day: currDateTime.date()});
    if(moment(expDate).isSame(moment().add(1,'day'), 'day')){
      var d = new Date();
      var hours = 24-d.getHours();
      return hours + 'hours';
    }else {
      if(expDate > currDate){
        var refDate = moment.duration(expDate.diff(currDate));
        var rafDateSec = refDate.asMilliseconds();
        if(rafDateSec <= 86400000){
          return humanizeDuration(rafDateSec,{ units: ['h'] , round : true});
        }else {
          return humanizeDuration(rafDateSec,{ units: ['d'] , round : true});
        }
      }else{
        return '--';
      }
    }
  }

  getAssociatesNames():any{
    return this.associateList.map( ass => ass.name.firstName + ' '+ ass.name.lastName);
  }

  getFullName(ass : Associate): string{
    if(ass && ass.name){
      return ass.name.firstName +' '+ ass.name.lastName;
    }else{
      return;
    }
  }

  associateSelected(id: string): void{
    let selectedUser: Associate;
    if(id){
      selectedUser = this.associateList.find(ass => ass.id == id);
    }else{
      selectedUser = this.associateList.find(ass => this.getFullName(ass) == this.selectedAssociateName);
    }
    if(selectedUser){
      this.isAssociatedSelect=true;
    }else {
      return;
    }
    App.currentAssociateId = selectedUser.id;
    this.selectedAssociateName = this.getFullName(selectedUser);
    this.rawSeachList=[];
    console.log("on close");
    this.searchList(true);
  }

  preventFucn(event){
    event.stopPropagation();
  }

  deleteDraft(searchListId,index){
    this.dialogsService
        .confirm('Confirm Dialog', 'Are you sure you want to Delete this Search File?', this.vcr)
        .subscribe(res => {
          if(res){
            this.isBusy = true;
            this.SearchService.searchActiveDelete(searchListId).subscribe(
                resp =>{
                  this.rawSeachList.splice(index,1);
                  this.isBusy=false;
                },
                error =>{
                  this.isBusy=false;
                  this.ErrorshowService.Showerror(error.status);
                }
            )
          }
          // console.log(res);
        });
  }


  showSearchResult(activeSearchItem) {
    var searchResultRequest = new SearchResultRequest();
    searchResultRequest.searchData = activeSearchItem;
    searchResultRequest.isAnyChangeinOldSearch = false;
    searchResultRequest.isNewCreatedSearch = false;
    App.searchResultData = JSON.stringify(searchResultRequest);
    let searchResult = JSON.parse(JSON.stringify(activeSearchItem));
    App.searchId = searchResult.id;
    App.isNewSearch = this.isNewSearchValue;
    App.isCredential=activeSearchItem.prioritizeBy;
    console.log(`will navigate to this page result....`)
    this.router.navigate(['/search/result'])
    //this.state.go('app.SearchResultComponent');
  }

  editDraft(draftList) {
    App.searchId=draftList.id;
    if(this.isCompanyActive){
      this.SearchService.searchGetList(App.searchId).subscribe(
          (resp:any) => {
            App.isRecruiter = resp.isRecruiter;
            App.isHiringManager = JSON.stringify(resp.isManager);
            App.isAdmin = resp.isAdmin;
            App.searchEditParam=JSON.stringify(draftList);
            //whenever edit the drft clear the before search params in search candidate page
            App.searchId = '';
            App.searchResultData = '';
            App.isNewSearch = '';
           // this.state.go('app.SearchCandidate');
           this.router.navigate(['/search'])
          },
          error => {
          }
      );
    }else {
      localStorage.removeItem('isAdmin');
      localStorage.removeItem('isRecruiter');
      localStorage.removeItem('isHiringManager');
      //whenever edit the drft clear the before search params in search candidate page
      App.searchId = '';
      App.searchResultData = '';
      App.isNewSearch = '';
      App.searchEditParam=JSON.stringify(draftList);
      //this.state.go('app.SearchCandidate');
      this.router.navigate(['/search'])
    }
  }
  duplicateActive(activeList){
    var dupParams = JSON.parse(JSON.stringify(activeList));
    dupParams.id = undefined;
    dupParams.userIdArr = undefined;
    App.searchEditParam=JSON.stringify(dupParams);
    //this.state.go('app.SearchCandidate');
    this.router.navigate(['/search'])
  }

  completedShowResult(completedList){
    var searchResultRequest = new SearchResultRequest();
    searchResultRequest.searchData = completedList;
    searchResultRequest.isAnyChangeinOldSearch = false;
    searchResultRequest.isNewCreatedSearch = false;
    App.searchResultData= JSON.stringify(searchResultRequest);
    let searchResult = JSON.parse(JSON.stringify(completedList));
    App.searchId=searchResult.id;
    App.isNewSearch=this.isNewSearchValue;
    App.isCredential=completedList.prioritizeBy;

    // console.log(`--- before redirecting to search result `, searchResult, this.isNewSearchValue, completedList.prioritizeBy)
    // this.router.navigate(['search', 'result'])
    this.router.navigate(['./../../search/result'], { relativeTo: this.acRoute })
    //this.state.go('app.SearchResultComponent');

  }

  completedDuplicate(activeList){
    App.searchEditParam=JSON.stringify(activeList);
    //this.state.go('app.SearchCandidate');
    this.router.navigate(['/search'])
  }
}
