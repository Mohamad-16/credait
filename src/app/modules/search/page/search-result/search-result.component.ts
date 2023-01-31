import { Component, OnInit, ViewContainerRef, Input, OnDestroy } from '@angular/core';
import { ConfirmDialogService } from 'src/app/data/service/confirm-dialog.service';
declare var $: any;
declare var jQuery: any;
import { SearchRequest, SearchResultRequest, SearchResults, ActiveSearchParam } from 'src/app/data/service/DTOs/search'
import { SearchServices } from 'src/app/data/service/search.services'
import { MESSAGES, snakBarTimeOut } from 'src/app/app.constants';
//import { UIRouter } from 'ui-router-ng2';
//import { Transition, StateService } from 'ui-router-ng2';
import { Utils } from 'src/app/utils/Utils';
import { App } from 'src/app/app.common'
import { SharedNavigate} from 'src/app/data/service/sharedNavigate.service';
// import { MatButtonModule } from '@angular/material/button'
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { AvailabilityType } from 'src/app/data/service/DTOs/common';
import { DatePipe } from '@angular/common';
import * as moment from 'moment';
import { ErrorshowService } from 'src/app/data/service/error_show.service';
import { environment } from 'src/environments/environment';
import { CredentialShowPopupComponent } from '../credential-show-popup/credential-show-popup.component';
import { RequestContactDetailPopupComponent } from '../request-contact-detail-popup/request-contact-detail-popup.component';
import { Router } from '@angular/router'

@Component({
    selector: 'app-search-result',
    templateUrl: './search-result.component.html',
    styleUrls: ['./search-result.component.scss', '../../../../../assets/base/bootstrap.css']
})
export class SearchResultComponent implements OnInit,OnDestroy {

    isUpdating: boolean;
    innerHeight = window.innerHeight;
    findScrollY = window.scrollY;
    paramObj: any;
    isNewSearch: boolean=true;
    isShowBCrumb: boolean = false;
    isBusy: boolean = false;
    rawSearchResultData: SearchResults;
    rawSearchResultUserDetails: Array<any> = [];
    public index: number = 0;
    public limit: number = 10;
    searchRequestResult: any;
    searchPa_rams: SearchRequest;
    activeSearchParam = new ActiveSearchParam();
    @Input()
    IMMIDIATE = 'IMMEDIATE';
    AVAILABLE = 'AVAIL';
    requestSentArray: Array<any> = [];
    isShowPreciseFilter: boolean = true;

    candidateCount: number = 1;
    newCandidateCount: number = 0;
    //state: StateService;
    jobReqSuccessParam: any;
    candidateNumber: number = 0;
    isAll: boolean;
    isRequestSent: boolean;
    isNewSearchReq: number;
    isShowDream: boolean=true;
    searchStatus:string;
    toolTip: 'Test tool tip';
    catId;
    btnPurchaseType;
    searchRemainingCount;

    filtershow: boolean = true;

    private fullImmediateFlag = 'assets/flag_new/F-Green.png';
    private fullAvailableFlag = 'assets/flag_new/F-Yellow.png';
    private fullNotAvailableFlag = 'assets/flag_new/F-Red.png';

    private partImmediateFlag = 'assets/flag_new/P-Green.png';
    private partAvailableFlag = 'assets/flag_new/P-Yellow.png';
    private partNotAvailableFlag = 'assets/flag_new/P-Red.png';

    private freeLanceImmediateFlag = 'assets/flag_new/FL-Green.png';
    private freeLanceAvailableFlag = 'assets/flag_new/FL-Yellow.png';
    private freeLanceNotAvailableFlag = 'assets/flag_new/FL-Red.png';


    _genderMale: boolean;
    @Input()
    public get genderMale(): boolean {
        return this._genderMale;
    }

    public set genderMale(v: boolean) {
        this._genderMale = v;
        this.setGenderFlag(v, this.searchRequestResult.searchData.searchGender, 'MALE');
    }

    private _genderFemale: boolean;
    @Input()
    public get genderFemale(): boolean {
        return this._genderFemale;
    }
    public set genderFemale(v: boolean) {
        this._genderFemale = v;
        this.setGenderFlag(v, this.searchRequestResult.searchData.searchGender, 'FEMALE');
    }

    private _genderTrans: boolean;
    @Input()
    public get genderTrans(): boolean {
        return this._genderTrans;
    }
    public set genderTrans(v: boolean) {
        this._genderTrans = v;
        this.setGenderFlag(v, this.searchRequestResult.searchData.searchGender, 'TRANSGENDER');
    }

    constructor(
        private router:Router,
        //private trans: Transition,
        private dialogsService: ConfirmDialogService,
        public vcr: ViewContainerRef,
        public dialog: MatDialog,
        public dialogRef: MatDialogRef<any>,
        private searchService: SearchServices,
        private serv:SharedNavigate,
        //private router: UIRouter,
        //stateService: StateService,
        public ErrorshowService: ErrorshowService
    ) {
        //this.state = stateService;

        App.searchEditParam = '';
        if (App.searchResultData) {
            this.searchRequestResult = JSON.parse(App.searchResultData);
            this.searchStatus = this.searchRequestResult.searchData.status;
            // this.searchRequestResult.searchData.status='';
            if( this.searchRequestResult.searchData.dreamJob && (
                (this.searchRequestResult.searchData.dreamJob.passionateWork && this.searchRequestResult.searchData.dreamJob.passionateWork.length > 0)
                || (this.searchRequestResult.searchData.dreamJob.passionateSubject && this.searchRequestResult.searchData.dreamJob.passionateSubject.length > 0)
                || (this.searchRequestResult.searchData.dreamJob.socialIssues && this.searchRequestResult.searchData.dreamJob.socialIssues.length > 0))) {
                this.isShowDream = false;
            }else {
                this.isShowDream = true;
            }
        }
        if (App.isNewSearch == '2') {
            this.isNewSearch = true;
            this.updateGenders();
        }else {
            this.isNewSearch = false;
        }

      if (!this.searchRequestResult.searchData)
        this.searchRequestResult.searchData = {}

      if (!this.searchRequestResult.searchData.prioritizeBy)
        this.searchRequestResult.searchData.prioritizeBy = 'PAST'

        if (!App.searchId) { //New search
            this.searchRequestResult.isNewCreatedSearch = true;
            this.searchRequestResult.isAnyChangeinOldSearch = false;
            this.showResult();
        } else if (App.searchId && this.searchRequestResult && this.searchRequestResult.searchData && this.searchRequestResult.searchData.status == 'DRAFT') { //Draft
            this.searchRequestResult.isNewCreatedSearch = true;
            this.searchRequestResult.isAnyChangeinOldSearch = false;
            this.showResult();
        } else { //Active search
            this.rawSearchResultUserDetails = [];
            // this.isNewSearch = false;
            this.showActiveResult(false);
            if(this.searchRequestResult.searchData && this.searchRequestResult.searchData.requestSendArray){
                this.requestSentArray = this.searchRequestResult.searchData.requestSendArray;
            }
        }

        console.log(`------------------- inside search result ----------------`, )
        if(localStorage.getItem("searchResultStarted")){
            localStorage.removeItem("searchResultStarted");
          }else{


           // this.router.navigateByUrl('/home');

        }
        //
        // $(function () {
        //     if ($('#my_div1').hasScrollBar()) {
        //         $('.thead').addClass('ml');
        //         console.log('true');
        //     }
        //     else {
        //         console.log('false');
        //         $('.thead').removeClass('ml');
        //     }
        // });
        // (function ($) {
        //     $.fn.hasScrollBar = function () {
        //         return this.get(0).scrollHeight > this.height();
        //     }
        // })(jQuery);
    }

    ngOnInit() {

      jQuery('#preciseFilter').on('click', function () {
          jQuery('.showFilter').slideToggle();
          // if(   jQuery('.showFilter').slideToggle())

      });


      // document.getElementById("search-static-notifi").innerHTML+= "Do not press the browser ‘back’ button. Your search results will be lost."
      // var element = document.getElementById("search-static-notifi");
      // element.classList.add("search-static-notifi");

      // let IsScroll = $('#my_div1').hasScrollBar();


  }


  ngOnDestroy() {

    }


    //Update Gendet checkbox if any
  updateGenders(){
    if(this.searchRequestResult.searchData && this.searchRequestResult.searchData.searchGender && this.searchRequestResult.searchData.searchGender.length > 0){
      this.searchRequestResult.searchData.searchGender.forEach( val =>{
        if(val == 'MALE'){
          this.genderMale = true;
        }else if(val == 'FEMALE'){
          this.genderFemale = true;
        }else{
          this.genderTrans = true;
        }
      })

    }
  }

    // scrollFunc() {
    //     if ($('#my_div1').hasScrollBar() == true) {
    //         $('.thead').addClass('ml');
    //     }
    //     else {
    //         $('.thead').removeClass('ml');
    //     }
    // }

    showResult() {
        this.isBusy = true;
        // this.candidateCount = 1;
        this.searchRequestResult.resultIndex = this.index;
        this.searchRequestResult.resultLimit = this.limit;
        let FinalCloneObj = JSON.parse(JSON.stringify(this.searchRequestResult));
        Utils.cleanObject(FinalCloneObj);
        //city list array converted to single string with comma seperator
        if(FinalCloneObj.searchData && FinalCloneObj.searchData.searchLocation){
            FinalCloneObj.searchData.searchLocation = FinalCloneObj.searchData.searchLocation.join('|');
        }

        this.searchService.showResults(FinalCloneObj).subscribe(
            (resp:any) => {
                this.isBusy = false;
                // for (let i = 0; i < resp.userDetails.length; i++) {
                // //     if (resp.userDetails[i].shared == false) {
                // //         resp.userDetails[i].text = 'Candidate' + this.candidateCount;
                // //         this.candidateCount++;
                // //     }
                //     if (resp.userDetails[i].isRequested) {
                //         this.requestSentArray.push(resp.userDetails[i].id);
                //     }
                // }
                this.rawSearchResultData = resp;
                var array3 = this.rawSearchResultUserDetails.concat(resp.userDetails);
                this.rawSearchResultUserDetails = array3;
                App.searchId = resp.searchId;
                FinalCloneObj.isNewCreatedSearch ? this.searchRemainingCount = resp.searchRemainingCount : ""
                this.btnPurchaseType = "Individual";
                if(this.rawSearchResultUserDetails.length >= 8){
                    $('.thead').addClass('ml');
                }else {
                    $('.thead').removeClass('ml');
                }
                jQuery('.showFilter').slideUp();
            },
            error => {
                this.isBusy = false;
                this.ErrorshowService.Showerror(error.status);
            }
        );
    }


    showActiveResult(isShow) {
        if (isShow) {
            this.isBusy = false;
        } else {
            this.isBusy = true;
        }
        this.activeSearchParam.index = this.index;
        this.activeSearchParam.limit = this.limit;
        this.activeSearchParam.searchId = App.searchId;
        this.searchService.searchActiveList(this.activeSearchParam).subscribe(
            (resp:any) => {
                this.rawSearchResultData = resp;
                // for (let i = 0; i < resp.userDetails.length; i++) {
                //     if (resp.userDetails[i].shared == false) {
                //         resp.userDetails[i].text = 'Candidate' + this.candidateCount;
                //         this.candidateCount++;
                //     }
                //     if (resp.userDetails[i].isRequested) {
                //         this.requestSentArray.push(resp.userDetails[i].id);
                //     }
                // }
                var array3 = this.rawSearchResultUserDetails.concat(resp.userDetails);
                this.rawSearchResultUserDetails = array3;
                if(this.rawSearchResultUserDetails.length >= 9) {
                    $('.thead').addClass('ml');
                }else {
                    $('.thead').removeClass('ml');
                }
                this.isUpdating = false;
                this.isBusy = false;

            },
            error => {
                this.isUpdating = false;
                this.isBusy = false;
                this.ErrorshowService.Showerror(error.status);
            }
        );
    }

    applyFilter() {
        this.index = 0;
        this.limit = 10;
      if (!this.searchRequestResult.searchData)
        this.searchRequestResult.searchData = {}

      if (!this.searchRequestResult.searchData.prioritizeBy)
        this.searchRequestResult.searchData.prioritizeBy = 'PAST'

        App.isCredential=this.searchRequestResult.searchData.prioritizeBy;
        App.searchResultData = JSON.stringify(this.searchRequestResult);
        this.searchRequestResult.isNewCreatedSearch = false;
        this.searchRequestResult.searchData.id = App.searchId;
        this.searchRequestResult.isAnyChangeinOldSearch = true;
        this.rawSearchResultUserDetails = [];
        this.showResult();
        this.isShowFilter();
    }


    onLoadMoreResults() {
        this.index = (this.rawSearchResultData.index * 1) + this.rawSearchResultData.limit;
        if (this.rawSearchResultData.total >= this.index && !this.isUpdating) {
            this.isUpdating = true;
            this.showActiveResult(true);
        }
    }

    getPartTimeFlag(flag: any) {
        if (flag && flag.part) {
            return (flag.part == AvailabilityType.immediate) ? this.partImmediateFlag : ((flag.part == AvailabilityType.available) ? this.partAvailableFlag : null);
        } else {
            return;
        }

    }

    getFullTimeFlag(flag: any) {
        if (flag && flag.full) {
            return (flag.full == AvailabilityType.immediate) ? this.fullImmediateFlag : ((flag.full == AvailabilityType.available) ? this.fullAvailableFlag : null);
        } else {
            return;
        }
    }

    getFreelanceFlag(flag: any) {
        if (flag && flag.freelance) {
            return (flag.freelance == AvailabilityType.immediate) ? this.freeLanceImmediateFlag : ((flag.freelance == AvailabilityType.available) ? this.freeLanceAvailableFlag : null);
        } else {
            return;
        }
    }

    setAvailableFlag(target: any, flag: boolean, flagString: string) {
        if (flag) {
            if (!target.array)
                target.array = [];
            target.array.push(flagString)
        } else {
            let index = target.array.findIndex(res => res == flagString);
            if (-1 < index) {
                target.array.splice(index, 1)
            }
        }
    }

    // @Input()
    // public get isGenderMALE(): boolean {
    //     return (this.searchRequestResult.searchData.searchGender && this.searchRequestResult.searchData.searchGender.indexOf('MALE') >= 0);
    // }

    // public set isGenderMALE(v: boolean) {
    //     if (v == true) {
    //         this.searchRequestResult.searchData.searchGender.push('MALE');
    //     } if (v == false) {
    //         let index = this.searchRequestResult.searchData.searchGender.indexOf('MALE');
    //         if (index != -1) {
    //             this.searchRequestResult.searchData.searchGender.splice(index, 1);
    //         }
    //     }
    // }

    // @Input()
    // public get isGenderFEMALE(): boolean {
    //     return (this.searchRequestResult.searchData.searchGender && this.searchRequestResult.searchData.searchGender.indexOf('FEMALE') >= 0);
    // }

    // public set isGenderFEMALE(v: boolean) {
    //     if (v == true) {
    //         this.searchRequestResult.searchData.searchGender.push('FEMALE');
    //     } if (v == false) {
    //         let index = this.searchRequestResult.searchData.searchGender.indexOf('FEMALE');
    //         if (index != -1) {
    //             this.searchRequestResult.searchData.searchGender.splice(index, 1);
    //         }
    //     }
    // }

    // @Input()
    // public get isGenderTRANS(): boolean {
    //     return (this.searchRequestResult.searchData.searchGender && this.searchRequestResult.searchData.searchGender.indexOf('TRANSGENDER') >= 0);
    // }

    // public set isGenderTRANS(v: boolean) {
    //     if (v == true) {
    //         this.searchRequestResult.searchData.searchGender.push('TRANSGENDER');
    //     } if (v == false) {
    //         let index = this.searchRequestResult.searchData.searchGender.indexOf('TRANSGENDER');
    //         if (index != -1) {
    //             this.searchRequestResult.searchData.searchGender.splice(index, 1);
    //         }
    //     }
    // }


    @Input()
    public get fultimeImmidiate(): boolean {
        return (this.searchRequestResult.searchData.availableFlags && this.searchRequestResult.searchData.availableFlags.full && this.searchRequestResult.searchData.availableFlags.full.indexOf(this.IMMIDIATE) >= 0);//this._fultimeImmidiate;
    }
    public set fultimeImmidiate(v: boolean) {
        //this._fultimeImmidiate = v;
        this.setAvailableFlag(
            {
                array: (this.searchRequestResult.searchData.availableFlags.full) ? this.searchRequestResult.searchData.availableFlags.full : this.searchRequestResult.searchData.availableFlags.full = []
            },
            v,
            this.IMMIDIATE
        )
    }

    @Input()
    public get fultimeAvailable(): boolean {
        return (this.searchRequestResult.searchData.availableFlags && this.searchRequestResult.searchData.availableFlags.full && this.searchRequestResult.searchData.availableFlags.full.indexOf(this.AVAILABLE) >= 0)
    }
    public set fultimeAvailable(v: boolean) {
        // this._fultimeAvailable = v;
        this.setAvailableFlag(
            {
                array: (this.searchRequestResult.searchData.availableFlags.full) ? this.searchRequestResult.searchData.availableFlags.full : this.searchRequestResult.searchData.availableFlags.full = []
            },
            v,
            this.AVAILABLE
        )
    }

    @Input()
    public get partTimeImmidiate(): boolean {
        return (this.searchRequestResult.searchData.availableFlags && this.searchRequestResult.searchData.availableFlags.part && this.searchRequestResult.searchData.availableFlags.part.indexOf(this.IMMIDIATE) >= 0)
    }
    public set partTimeImmidiate(v: boolean) {
        // this._partTimeImmidiate = v;
        this.setAvailableFlag(
            {
                array: (this.searchRequestResult.searchData.availableFlags.part) ? this.searchRequestResult.searchData.availableFlags.part : this.searchRequestResult.searchData.availableFlags.part = []
            },
            v,
            this.IMMIDIATE
        )
    }
    @Input()
    public get partTimeAvailable(): boolean {
        return (this.searchRequestResult.searchData.availableFlags && this.searchRequestResult.searchData.availableFlags.part && this.searchRequestResult.searchData.availableFlags.part.indexOf(this.AVAILABLE) >= 0)
    }
    public set partTimeAvailable(v: boolean) {
        this.setAvailableFlag(
            {
                array: (this.searchRequestResult.searchData.availableFlags.part) ? this.searchRequestResult.searchData.availableFlags.part : this.searchRequestResult.searchData.availableFlags.part = []
            },
            v,
            this.AVAILABLE
        )
    }

    @Input()
    public get freelanceImmidiate(): boolean {
        return (this.searchRequestResult.searchData.availableFlags && this.searchRequestResult.searchData.availableFlags.freelance && this.searchRequestResult.searchData.availableFlags.freelance.indexOf(this.IMMIDIATE) >= 0)
    }
    public set freelanceImmidiate(v: boolean) {
        this.setAvailableFlag(
            {
                array: (this.searchRequestResult.searchData.availableFlags.freelance) ? this.searchRequestResult.searchData.availableFlags.freelance : this.searchRequestResult.searchData.availableFlags.freelance = []
            },
            v,
            this.IMMIDIATE
        )
    }

    @Input()
    public get freelanceAvailable(): boolean {
        return (this.searchRequestResult.searchData.availableFlags && this.searchRequestResult.searchData.availableFlags.freelance && this.searchRequestResult.searchData.availableFlags.freelance.indexOf(this.AVAILABLE) >= 0)
    }
    public set freelanceAvailable(v: boolean) {
        this.setAvailableFlag(
            {
                array: (this.searchRequestResult.searchData.availableFlags.freelance) ? this.searchRequestResult.searchData.availableFlags.freelance : this.searchRequestResult.searchData.availableFlags.freelance = []
            },
            v,
            this.AVAILABLE
        )
    }
    preventFucn(event) {
        event.stopPropagation();
    }

    getAge(dob) {
        return moment().diff(dob, 'years', false);
    }


    delResultList(id, index) {
        let userId = id;
        let searchId = App.searchId;
        this.dialogsService
            .confirm('Confirm Dialog', 'Are you sure you want to Delete this Candidate?', this.vcr)
            .subscribe(res => {
                if (res) {
                    this.isBusy = true;
                    this.searchService.deleteResultList(searchId, userId).subscribe(
                        resp => {
                            this.rawSearchResultUserDetails.splice(index, 1);
                            this.isBusy = false;
                        },
                        error => {
                            this.isBusy = false;
                            this.ErrorshowService.Showerror(error.status);
                        }
                    );
                }
                // console.log(res);
            });
    }
    isShowFilter() {
        this.filtershow = !this.filtershow;
    }

    rowSelected(userDetail) {
        App.selectedUserData = JSON.stringify(userDetail);
        App.isRequestSent = (((this.requestSentArray.length > 0) || (this.rawSearchResultData.messageSent > 0)))? 'true': '';
        ////// --- rajesh editing ---
        // if (userDetail.visibility == 'PUBLIC') {
           // Store

           localStorage.setItem("targetTestPage", JSON.stringify(this.requestSentArray));
          //  console.log("data recived in if", this.requestSentArray)



           window.open('/search/candidate-profile','_blank');
        // } else {
        //     console.log("data recived in else")
        //     this.router.stateService.go('app.candidateProfile', { userIDArray: this.requestSentArray });
        // }
       // console.log(`candidate profile load `)
      //  this.router.navigate(['/search/candidate-profile'])
    }

    // onValidField() {
    //     this.isAll = false;
    // }

    isValidAllBtn() {
        this.searchRequestResult.searchData.ageRange.from = null;
        this.searchRequestResult.searchData.ageRange.to = null;
    }

    getRoundNumber(num) {
        return Math.round(num);
    }

    back() {
        window.history.back();
    }

    preventFunc(event) {
        event.stopPropagation();
    }

    goBackBrowser() {
        history.go(-1);
    }

    getCandidateNumber(visibility) {
        if (visibility == 'CONFIDENTIAL') {
            this.candidateCount++;
            return this.candidateCount;
        }
    }
    requestContactPopup(userId) {
        if ((this.requestSentArray && this.requestSentArray.length > 0) || this.rawSearchResultData.messageSent > 0) {
            this.sendRequest(userId);
        } else {
            const config = new MatDialogConfig();
            config.viewContainerRef = this.vcr;
            this.dialogRef = this.dialog.open(RequestContactDetailPopupComponent, config);
            this.dialogRef.componentInstance.selectedUserId = userId;
            this.dialogRef.afterClosed().subscribe(
                result => {
                    if (result) {
                        this.requestSentArray.push(userId);
                        // this.isNewSearch = false;
                        let selectedUser = this.rawSearchResultUserDetails.find((userDetail) => {
                            return userDetail.id == userId;
                        });
                        if (selectedUser) {
                            selectedUser.isRequested = true;
                        }
                    }
                    this.dialogRef = null;
                }
            );
        }
    }
    sendRequest(userId: string) {
        const data = {
            companyId: this.searchRequestResult.searchData.searchForId,
            searchId: App.searchId, osType: environment.osType
        };
        this.searchService.RequestContactDetail(data, userId).subscribe(
            resp => {
                this.isBusy = false;
                this.requestSentArray.push(userId);
                let selectedUser = this.rawSearchResultUserDetails.find((userDetail) => {
                    return userDetail.id == userId;
                });
                if (selectedUser) {
                    selectedUser.isRequested = true;
                }
            },
            error => {
                this.isBusy = false;
                this.ErrorshowService.Showerror(error.status);
            }
        )
    }

    setGenderFlag(flag, array, value) {
        if (!array) {
            array = [];
        }
        if (flag) {
            if (array.indexOf(value) == -1) {
                array.push(value);
            }
        } else {
            var index = array.indexOf(value);
            if (index != -1) {
                array.splice(index, 1);
            }
        }
    }

    isShowCredential() {
        const config = new MatDialogConfig();
        config.viewContainerRef = this.vcr;
        this.dialogRef = this.dialog.open(CredentialShowPopupComponent, config);
        this.dialogRef.componentInstance.credentials = this.searchRequestResult.searchData.credentials;
        this.dialogRef.componentInstance.dreamJob = this.searchRequestResult.searchData.dreamJob;
        this.dialogRef.componentInstance.traitMatrix = this.searchRequestResult.searchData.traitMatrix;
        this.dialogRef.afterClosed().subscribe(
            result => {
                this.dialogRef = null;
            }
        );
    }

    buyMoreBtn(type){
        //redirect the payment page when user dont have token
          if(type == "Individual"){
            this.catId = 'profile';
           // this.state.go('app.CredaitHome.Payment');
           this.router.navigate(['/home/myPay',{isCategory:this.catId}])
            this.serv.raiseEvent("me")
          }else{
            this.catId = 'company';
            //this.state.go('app.CredaitHome.CompanyPayment');
            this.router.navigate(['/home/myPay',{isCategory:this.catId}])
            this.serv.raiseEvent("company")
          }
      }


}
