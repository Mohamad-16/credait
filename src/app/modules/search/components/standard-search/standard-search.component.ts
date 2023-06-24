import { Component, OnInit, Input, ViewContainerRef, Output, EventEmitter, ViewChild } from '@angular/core';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';

//import { CredentialsPickerDialogComponent } from 'src/app/data/shared/credentials-picker-dialog/credentials-picker-dialog.component'
//import { TraitMatrixDialogComponent } from 'src/app/shared/trait-matrix-dialog/trait-matrix-dialog.component'
import { CompanyServices } from 'src/app/data/service/company.services'
import { AccountServices } from 'src/app/data/service/account.services'
import { SearchRequest } from 'src/app/data/service/DTOs/search'
import { Company } from 'src/app/data/service/DTOs/company'
import { CreditSerivces } from 'src/app/data/service/credit.services';
//import { TokenDialogComponent} from "../tokendialog/tokendialog.component";
//import { TimeExpiredTokenDialogComponent } from '../timeexpiredtokendialog/timeexpiredtokendialog.component';
//import { TokenfreedialogComponent } from '../tokenfreedialog/tokenfreedialog.component'
//import { ActivateTokenfreedialogComponent } from '../activatetokenfreedialog/activatetokenfreedialog.component'
import { Associate } from 'src/app/data/service/DTOs/associate'
import { App } from 'src/app/app.common'
import { MatSnackBar } from "@angular/material/snack-bar";
import { MatChipInputEvent } from "@angular/material/chips";

//import {UIRouter} from "ui-router-ng2";
import { MESSAGES, snakBarTimeOut } from "src/app/app.constants";
//import { Transition, StateService } from "ui-router-ng2";
import { SharedNavigate } from 'src/app/data/service/sharedNavigate.service';
import { REGEX } from "src/app/data/service/regex.service";
import { MapService } from "src/app/data/service/map.service";
//import {TranslateService} from 'ng2-translate';
import { searchListParam } from "src/app/data/service/DTOs/search-list";
import { ErrorshowService } from "src/app/data/service/error_show.service";

const _ = require('underscore');
import * as waterfall from 'async/waterfall';
import * as eachSeries from 'async/eachSeries';
import { CredentialsPickerDialogComponent } from 'src/app/modules/application-common/components/credentials-picker-dialog/credentials-picker-dialog.component';
import { TraitMatrixDialogComponent } from '../trait-matrix-dialog/trait-matrix-dialog.component';
import { TokenDialogComponent } from 'src/app/modules/home/components/tokendialog/tokendialog.component';
import { TimeExpiredTokenDialogComponent } from '../timeexpiredtokendialog/timeexpiredtokendialog.component';
import { TokenfreedialogComponent } from '../tokenfreedialog/tokenfreedialog.component';
import { ActivateTokenfreedialogComponent } from '../activatetokenfreedialog/activatetokenfreedialog.component';
import { Router, RouterEvent } from '@angular/router';
import { GooglePlaceDirective } from 'ngx-google-places-autocomplete';
import { debounceTime, distinctUntilChanged, filter } from 'rxjs/operators';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-standard-search',
  templateUrl: './standard-search.component.html',
  styleUrls: ['./standard-search.component.scss']
})
export class StandardSearchComponent implements OnInit {

  isBusy: boolean;
  @Input()
  searchParams: SearchRequest;
  @Output()
  searchForSelected: EventEmitter<any> = new EventEmitter<any>();
  rawCompanyList: Array<Company>;
  rawAssociateList: Array<Associate>;
  searchForList: Array<any> = [];
  errorMap: any;
  public isValid: boolean = true;
  searchForName: string;
  searchToken: string;
  token;
  remaingSearchCount
  popupTokenType;
  userOrCompanyId;
  totalSearchCount;
  activateTokenDialog: boolean = true;
  btnPurchaseType = "Individual";
  catId;

  //autocomplete
  selectedCountry = new FormControl();
  placeList: Array<any> = [];
  public placeModel: any;
  public selectedPlace = '';

  @Input() validSearchName: boolean;
  @Input() validSearchId: boolean;
  @Input() ValidSuperSkill: boolean;
  @Input() isValidCredentials: boolean;
  @Input() isRecruiter: boolean;
  @Input() isHiringManager: boolean;


  @Output() isShowGlbalBtn1: EventEmitter<any> = new EventEmitter<any>();
  @Output() isShowGlbalBtn2: EventEmitter<any> = new EventEmitter<any>();
  @Output() onValidChange = new EventEmitter();


  get userId(): string {
    return App.userId;
  }

  public errMsg;
  public strLength: number;
  public textSpaceCount: number = 0;
  public onlyForAutoComplete: boolean = true;

  //Err Intimation IsCheck
  canShowIndustryHint: boolean = true;
  canShowsubIndustryHint: boolean = true;
  canShowSubjectHint: boolean = true;
  canShowSkillHint: boolean = true;
  canShowToolHint: boolean = true;
  canShowLanguageHint: boolean = true;
  canShowCityHint: boolean = true;


  isWordIndustry: boolean = false;
  isWordSubIndustry: boolean = false;
  isWordSubject: boolean = false;
  isWordSkill: boolean = false;
  isWordTool: boolean = false;
  isWordLanguage: boolean = false;

  @Input()
  autocompleteItemsForIndustory: Array<string>;
  @Input()
  autocompleteItemsForSubIndustory: Array<string>;
  @Input()
  autocompleteItemsForSubjectExperties: Array<string>;
  @Input()
  autocompleteItemsForSkills: Array<string>;
  @Input()
  autocompleteItemsForTools: Array<string>;
  @Input()
  autocompleteItemsForLanguages: Array<string>;
  @Input()
  autocompleteItemsForCity: Array<string>;

  rawItemsForIndustry: Array<string>;
  rawItemsForSubIndustory: Array<string>;
  rawItemsForSubjectExperties: Array<string>;
  rawItemsForSkills: Array<string>;
  rawItemsForTools: Array<string>;
  rawItemsForLanguages: Array<string>;
  rawItemsForCity: Array<string>;

  dialogRef: MatDialogRef<CredentialsPickerDialogComponent>;
  dialogRefToken: MatDialogRef<TokenDialogComponent>;
  expiredDialogToken: MatDialogRef<TimeExpiredTokenDialogComponent>;
  freeTokenDialogToken: MatDialogRef<TokenfreedialogComponent>;
  ActivatefreeTokenDialog: MatDialogRef<ActivateTokenfreedialogComponent>;
  @ViewChild("placesRef") placesRef: GooglePlaceDirective;

  @Input()
  currentUserId = App.userId;
  //state: StateService;

  public filteredRawCredentials;
  constructor(public dialog: MatDialog,
    //stateService: StateService,
    public serv: SharedNavigate, public creditService: CreditSerivces, public vcr: ViewContainerRef,
    public ErrorshowService: ErrorshowService,
    //private translate: TranslateService,
    public viewContainerRef: ViewContainerRef,
    private router: Router,
    //private router: UIRouter,
    private snackBar: MatSnackBar, private companyService: CompanyServices, private accountService: AccountServices) {
    // App.userId;
    //translate.use('en');
    this.errorMap = new MapService();
    //this.state = stateService;
    // this.isBusy = true;
    this.companyService.listAssociateAndCompany().subscribe(
      resp => {
        this.rawCompanyList = resp.companyList;
        this.rawAssociateList = resp.associateList;
        this.getSearchForList();
        console.log("comp list", this.rawCompanyList);
        this.isBusy = false;
      },
      error => {
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      }
    );
    this.getAutoCompleteLists();

  }

  ngOnInit() {

    //autocomplete

    this.selectedCountry.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe(data => {
        if (data == '') {

        } else {
          if (typeof (data) == 'string') {
            this.getCountryData(data)
          }
        }
      });

    //search draft result comes on this page auto fil the search location in search candidate page.
    if (this.searchParams)
      if (this.searchParams.searchLocation && this.searchParams.searchLocation[0] instanceof Array) {
        let tempVal = this.searchParams.searchLocation[0];
        let tempLength = this.searchParams.searchLocation[0].length;
        this.searchParams.searchLocation = [];
        if (tempLength > 1) {
          for (let i of tempVal) {
            this.searchParams.searchLocation.push(i);
          }
        } else {
          this.searchParams.searchLocation = tempVal;
        }
      }

    //this fun called for when user from show result page to search result page back auto fill the me because
    //get the token count and set searchname will there
    this.OnClosed();

  }

  city: any;
  getAddress(event: any) {
    var address = event;
    console.log("address>>>", address);
    if (address) {
      this.city = '';
    }
    // console.log(this.searchParams);
    if (this.searchParams) {
      if (this.searchParams.searchLocation && (this.searchParams.searchLocation.indexOf(address) == -1) && (this.searchParams.searchLocation.length < 10)) {
        this.searchParams.searchLocation.push(address);
        this.searchParams.searchLocation.join('|')
        console.log(this.searchParams.searchLocation)
      } else if (!this.searchParams.searchLocation || !this.searchParams.searchLocation.length) {
        this.searchParams.searchLocation = [];
        this.searchParams.searchLocation.push(address);
        this.searchParams.searchLocation.join('|')
      }

    }
  }

  isEnter(eve) {

  }

  selectCity() {
    console.log('city');
  }

  isCheckValidation() {
    console.log(`---- inside check validation ---`, this.validSearchName, this.validSearchId, this.ValidSuperSkill)
    if (this.validSearchName == true) {
      this.errorMap.put("searchFName", MESSAGES.msg["ERR74"]);
    } else {
      this.errorMap.remove("searchFName");
    }
    if (this.validSearchId == true) {
      this.errorMap.put("searchID", MESSAGES.msg["ERR74"]);
    } else {
      this.errorMap.remove("searchID");
    }
    if (this.ValidSuperSkill == true) {
      this.errorMap.put("talents", MESSAGES.msg["ERR74"]);
    } else {
      this.errorMap.remove("talents");
    }
  }

  isCheckValidation2(searchname, searchid, talents) {
    this.validSearchName = searchname
    this.validSearchId = searchid
    this.ValidSuperSkill = talents
  }


  openDefaultTokenDialog() {
    const config = new MatDialogConfig();
    config.viewContainerRef = this.vcr;
    this.dialogRefToken = this.dialog.open(TokenDialogComponent, config);
    this.dialogRefToken.componentInstance.token = this.token;
    this.dialogRefToken.componentInstance.popupTokenType = this.popupTokenType;
    this.dialogRefToken.componentInstance.totalSearchCount = this.totalSearchCount;
    this.dialogRefToken.componentInstance.activateTokenDialog = this.activateTokenDialog;
    this.dialogRefToken.componentInstance.userOrCompanyId = this.userOrCompanyId;
    this.dialogRefToken.afterClosed().subscribe(result => {
      this.dialogRefToken = null;
      //set the search token value
      if (result) {
        this.OnClosed();
      }
    });
  }


  openTimeExpiredTokenDialog() {
    const config = new MatDialogConfig();
    config.viewContainerRef = this.vcr;
    this.expiredDialogToken = this.dialog.open(TimeExpiredTokenDialogComponent, config);
    this.expiredDialogToken.componentInstance.popupTokenType = this.popupTokenType;
    this.expiredDialogToken.componentInstance.token = this.token;
    this.expiredDialogToken.componentInstance.userOrCompanyId = this.userOrCompanyId;
    this.expiredDialogToken.componentInstance.totalSearchCount = this.totalSearchCount;
    this.expiredDialogToken.componentInstance.activateTokenDialog = this.activateTokenDialog;
    this.expiredDialogToken.afterClosed().subscribe(result => {
      this.expiredDialogToken = null;
      //set the search token value

    });
  }



  openFreeTokenDialog() {
    const config = new MatDialogConfig();
    config.viewContainerRef = this.vcr;
    this.freeTokenDialogToken = this.dialog.open(TokenfreedialogComponent, config);
    this.freeTokenDialogToken.componentInstance.userOrCompanyId = this.userOrCompanyId;
    this.freeTokenDialogToken.componentInstance.popupTokenType = this.popupTokenType;
    this.freeTokenDialogToken.afterClosed().subscribe(result => {
      this.freeTokenDialogToken = null;
      //set the search token value
      if (result) {
        // this.OnClosed();
      }
    });
  }

  openActivateFreeTokenDialog() {
    const config = new MatDialogConfig();
    config.viewContainerRef = this.vcr;
    this.ActivatefreeTokenDialog = this.dialog.open(ActivateTokenfreedialogComponent, config);
    this.ActivatefreeTokenDialog.componentInstance.userOrCompanyId = this.userOrCompanyId;
    this.ActivatefreeTokenDialog.componentInstance.token = this.token;
    this.ActivatefreeTokenDialog.componentInstance.popupTokenType = this.popupTokenType;
    this.ActivatefreeTokenDialog.afterClosed().subscribe(result => {
      this.ActivatefreeTokenDialog = null;
      //set the search token value
      if (result) {
        this.OnClosed();
      }
    });
  }


  searchFor() {
    let Data = {
      "type": "",
      "companyId": ""
    }

    if (this.searchParams && this.searchParams.searchForId) {
      if (this.searchParams.searchForId == App.userId) {
        this.searchForName = 'Me';
        Data.type = 'INDIVIDUAL';
        this.popupTokenType = 'Individual';
      } else {
        var rawSearchForListItem = this.searchForList.find(item => item.id == this.searchParams.searchForId);
        this.searchForName = rawSearchForListItem.name;
        this.searchForSelected.emit(rawSearchForListItem);
        this.isShowGlbalBtn1.emit(rawSearchForListItem.id);
        Data.type = 'COMPANY';
        this.popupTokenType = 'Company';
      }

      Data.companyId = this.searchParams.searchForId;

      this.creditService.getSearchToken(Data).subscribe(
        (resp: any) => {

          let TokenExpiredKey = resp.result.isTokenExpired

          //set value of token dialog popup
          this.searchParams.searchToken = resp.result.token;
          this.totalSearchCount = resp.result.totalSearchCount;
          this.token = resp.result.freeToken;
          this.userOrCompanyId = Data.companyId;

          //already assinged to remaining count token no need to check below conditions
          //allow the search result
          if (resp.result.remaingSearchCount)
            return;


          if (resp.result.recruiterTokenExpire) {
            this.token = resp.result.freeToken;
            this.totalSearchCount = resp.result.totalSearchCount;
            this.remaingSearchCount = resp.result.remaingSearchCount;
            this.userOrCompanyId = Data.companyId;
            // if(this.token != 0){
            //   this.activateTokenDialog = false;
            // }else{
            //   this.activateTokenDialog = true;
            // }
            this.openTimeExpiredTokenDialog();

          } else if (resp.result.isFreeTailAvailble) {

            this.openFreeTokenDialog();
            this.userOrCompanyId = Data.companyId;

          } else if (resp.result.isBeforePurchaseToken && this.popupTokenType == 'Company') {
            this.userOrCompanyId = Data.companyId;
            this.remaingSearchCount = resp.result.remaingSearchCount;
            this.totalSearchCount = resp.result.totalSearchCount;
            this.token = resp.result.freeToken;
            this.openActivateFreeTokenDialog();

          } else if (resp.result.isFirstToken) {
            this.userOrCompanyId = Data.companyId;
            this.remaingSearchCount = resp.result.remaingSearchCount;
            this.totalSearchCount = resp.result.totalSearchCount;
            this.token = resp.result.freeToken;
            this.openActivateFreeTokenDialog();

          } else if (TokenExpiredKey) {
            this.token = resp.result.freeToken;
            this.totalSearchCount = resp.result.totalSearchCount;
            this.remaingSearchCount = resp.result.remaingSearchCount;
            this.userOrCompanyId = Data.companyId;
            if (this.token != 0) {
              this.activateTokenDialog = false;
            } else {
              this.activateTokenDialog = true;
            }
            this.openTimeExpiredTokenDialog();

          } else if (!resp.result.token && resp.result.freeToken) {
            this.activateTokenDialog = false;
            this.token = resp.result.freeToken;
            this.totalSearchCount = resp.result.totalSearchCount;
            this.remaingSearchCount = resp.result.remaingSearchCount;
            this.userOrCompanyId = Data.companyId;
            this.openDefaultTokenDialog();

          } else if (resp.result.token == "" && resp.result.freeToken == "") {
            this.activateTokenDialog = true;
            this.openDefaultTokenDialog();

          } else if (resp.result.token && resp.result.freeToken) {
            this.searchForSelected.emit(rawSearchForListItem);
          }

        },
        error => {

        }
      )
    }
  }

  addCityInput(event: MatChipInputEvent): void {
    const input = event.input;
    const value = event.value;
    console.log(`here input event triggered .... `, input, value)
    // // Add our fruit
    // if ((value || '').trim()) {
    //   this.fruits.push(value.trim());
    // }

    // Reset the input value
    if (input) {
      input.value = '';
    }

    //this.fruitCtrl.setValue(null);
  }

  getAutoCompleteLists() {
    //get hte list from APIs
    this.accountService.getCityList().subscribe(
      (resp: any) => {
        this.rawItemsForCity = resp.cities;
        this.autocompleteItemsForCity = resp.cities.map(cred => cred.city).sort();
      },
      error => {
        this.ErrorshowService.Showerror(error.status);
      }
    );

    this.accountService.listCredentials('INDUSTRY').subscribe(
      resp => {
        this.rawItemsForIndustry = resp.data;
        this.autocompleteItemsForIndustory = resp.data.map(cred => cred.credentialName).sort();
      },
      error => {
        this.ErrorshowService.Showerror(error.status);
      }
    );

    this.accountService.listCredentials('SUBINDUSTRY').subscribe(
      resp => {
        this.rawItemsForSubIndustory = resp.data;
        this.autocompleteItemsForSubIndustory = resp.data.map(cred => cred.credentialName).sort();
      },
      error => {
        this.ErrorshowService.Showerror(error.status);
      }
    );

    this.accountService.listCredentials('SUBJECTEXPERTISE').subscribe(
      resp => {
        this.rawItemsForSubjectExperties = resp.data;
        this.autocompleteItemsForSubjectExperties = resp.data.map(cred => cred.credentialName).sort();
      },
      error => {
        this.ErrorshowService.Showerror(error.status);
      }
    );

    this.accountService.listCredentials('SKILL').subscribe(
      resp => {
        this.rawItemsForSkills = resp.data;
        this.autocompleteItemsForSkills = resp.data.map(cred => cred.credentialName).sort();
      },
      error => {
        this.ErrorshowService.Showerror(error.status);
      }
    );

    this.accountService.listCredentials('TOOLS').subscribe(
      resp => {
        this.rawItemsForTools = resp.data;
        this.autocompleteItemsForTools = resp.data.map(cred => cred.credentialName).sort();
      },
      error => {
        this.ErrorshowService.Showerror(error.status);
      }
    );

    this.accountService.listCredentials('LANGUAGES').subscribe(
      resp => {
        this.rawItemsForLanguages = resp.data;
        this.autocompleteItemsForLanguages = resp.data.map(cred => cred.credentialName).sort();
      },
      error => {
        this.ErrorshowService.Showerror(error.status);
      }
    );
  }

  getSearchForList() {
    this.searchForList = [];
    if (this.rawCompanyList && 0 < this.rawCompanyList.length) {
      this.rawCompanyList.forEach(comp => {
        return this.searchForList.push({ id: comp.id, name: comp.companyName, category: 'COMPANY' });
      });

    }
    if (this.rawAssociateList && 0 < this.rawAssociateList.length) {
      this.rawAssociateList.forEach(ass => {
        return this.searchForList.push({ id: ass.id, name: this.getAssociateName(ass.name), category: 'ASSOCIATE' });
      });
    }
    //console.log("All detail",this.searchForList);
    this.searchFor();
    // this.isCheckCompanySelected();
  }

  getAssociateName(name: any) {
    return name.firstName + ' ' + name.lastName;
  }
  isValidField() {
    this.isShowGlbalBtn2.emit(this.searchParams.searchName);
  }

  OnClosed() {
    if (!this.searchForName) {
      return;
    }

    let Data = {
      "type": "",
      "companyId": ""
    }

    let isValidId;
    if (this.searchForName == 'Me') {
      isValidId = App.userId;
      Data.type = 'INDIVIDUAL';
      this.popupTokenType = 'Individual';
    } else {
      var selectedFor = this.searchForList.find(item => item.name == this.searchForName);
      isValidId = selectedFor.id;
      Data.type = 'COMPANY';
      this.popupTokenType = 'Company';
    }

    //this value set for when the navigate payment page company or not
    this.btnPurchaseType = this.popupTokenType;

    this.searchParams.searchForId = isValidId;
    this.searchForSelected.emit(selectedFor);
    this.isShowGlbalBtn1.emit(isValidId);
    Data.companyId = this.searchParams.searchForId;

    this.creditService.getSearchToken(Data).subscribe(
      (resp: any) => {

        let TokenExpiredKey = resp.result.isTokenExpired

        //set value of token dialog popup
        this.searchParams.searchToken = resp.result.token;
        this.totalSearchCount = resp.result.totalSearchCount;
        this.token = resp.result.freeToken;
        this.userOrCompanyId = Data.companyId;

        //already assinged to remaining count token no need to check below conditions
        //allow the search result
        if (resp.result.remaingSearchCount)
          return;


        if (resp.result.recruiterTokenExpire) {
          this.token = resp.result.freeToken;
          this.totalSearchCount = resp.result.totalSearchCount;
          this.remaingSearchCount = resp.result.remaingSearchCount;
          this.userOrCompanyId = Data.companyId;
          // if(this.token != 0){
          //   this.activateTokenDialog = false;
          // }else{
          //   this.activateTokenDialog = true;
          // }
          this.openTimeExpiredTokenDialog();

        } else if (resp.result.isFreeTailAvailble) {

          this.openFreeTokenDialog();
          this.userOrCompanyId = Data.companyId;

        }
        else if (TokenExpiredKey) {
          this.token = resp.result.freeToken;
          this.totalSearchCount = resp.result.totalSearchCount;
          this.remaingSearchCount = resp.result.remaingSearchCount;
          this.userOrCompanyId = Data.companyId;
          console.log("token expired>>>>>>>>>>>>>")
          if (this.token != 0) {
            this.activateTokenDialog = false;
          } else {
            this.activateTokenDialog = true;
          }
          this.openTimeExpiredTokenDialog();
        } else if (resp.result.isBeforePurchaseToken && this.popupTokenType == 'Company') {
          this.userOrCompanyId = Data.companyId;
          this.remaingSearchCount = resp.result.remaingSearchCount;
          this.totalSearchCount = resp.result.totalSearchCount;
          this.token = resp.result.freeToken;
          this.openActivateFreeTokenDialog();

        } else if (resp.result.isFirstToken) {
          this.userOrCompanyId = Data.companyId;
          this.remaingSearchCount = resp.result.remaingSearchCount;
          this.totalSearchCount = resp.result.totalSearchCount;
          this.token = resp.result.freeToken;
          this.openActivateFreeTokenDialog();

        } else if (!resp.result.token && resp.result.freeToken) {
          this.activateTokenDialog = false;
          this.token = resp.result.freeToken;
          this.totalSearchCount = resp.result.totalSearchCount;
          this.remaingSearchCount = resp.result.remaingSearchCount;
          this.userOrCompanyId = Data.companyId;
          this.openDefaultTokenDialog();

        } else if (resp.result.token == "" && resp.result.freeToken == "") {
          this.activateTokenDialog = true;
          this.token = resp.result.freeToken;
          this.openDefaultTokenDialog();
        } else if (resp.result.token && resp.result.freeToken) {
          this.searchForSelected.emit(selectedFor);
          this.token = resp.result.freeToken;
        }
      },
      error => {

      }
    )

  }


  buyMoreBtn(type) {
    console.log('type',type)
    //redirect the payment page when user dont have token
    if (type == "Individual") {
      this.catId = 'profile';
      // this.state.go('app.CredaitHome.Payment');
      this.router.navigate(['/search/myPay', { isCategory: this.catId }])
      localStorage.setItem('fromSearch', this.catId);
      this.serv.raiseEvent("me")
    } else {
      this.catId = 'company';
      // this.state.go('app.CredaitHome.CompanyPayment');
      this.router.navigate(['/search/myPay', { isCategory: this.catId }])
      localStorage.setItem('fromSearch', this.catId);
      this.serv.raiseEvent("company")
    }
  }

  // isCheckCompanySelected(){
  //   if(this.searchForName){
  //     var selectedObj = this.searchForList.find(item => item.name == this.searchForName);
  //   }else {
  //     return;
  //   }
  //   this.searchParams.searchForId=selectedObj.id;
  //   this.searchForSelected.emit(selectedObj);
  //   this.isShowGlbalBtn1.emit(selectedObj.id);
  // }


  validateStandardSearch(validateCode: number): boolean {
    if (validateCode == 0) {
      this.errorMap = new MapService();
    }
    if (validateCode == 0 || validateCode == 1) {
      if (this.searchParams.searchForId == undefined
        || this.searchParams.searchForId == null
        || this.searchParams.searchForId == "") {
        this.errorMap.put("searchID", MESSAGES.msg["ERR78"]);
      } else {
        this.errorMap.remove("searchID");
      }
    }
    if (validateCode == 0 || validateCode == 2) {
      if (this.searchParams.searchName == undefined
        || this.searchParams.searchName == null
        || this.searchParams.searchName == "") {
        this.errorMap.put("searchFName", MESSAGES.msg["ERR74"]);
      } else {
        this.errorMap.remove("searchFName");
      }
    }

    if (this.errorMap.isEmpty()) {
      return true;
    } else {
      return false;
    }
  }

  showTraits() {
    let config = new MatDialogConfig();
    config.viewContainerRef = this.viewContainerRef;
    let dialogRef: any = this.dialog.open(TraitMatrixDialogComponent, config);
    localStorage.setItem("traitSelected", JSON.stringify(this.searchParams.traitMatrix));
    dialogRef.componentInstance.searchObject = this.searchParams;
    dialogRef.componentInstance.showTraitLegend = false;
    dialogRef.afterClosed().subscribe(
      result => {
        this.dialogRef = null
        if (result) {
          this.searchParams.traitMatrix = JSON.parse(localStorage.getItem('traitSelected'));
        }
      }
    );
  }

  showCredential(key) {
    //console.log("click");
    this.updateCredentials(key);
    let config = new MatDialogConfig();
    config.viewContainerRef = this.viewContainerRef;
    localStorage.setItem('libAddId', App.userId);
    this.dialogRef = this.dialog.open(CredentialsPickerDialogComponent, config);
    switch (key) {
      case 'INDUSTRY':
        if (!this.searchParams.credentials.industry) {
          this.searchParams.credentials.industry = new Array<string>();
        }
        if (!this.autocompleteItemsForIndustory) {
          this.autocompleteItemsForIndustory = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.searchParams.credentials.industry;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForIndustory;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Industry';
        this.dialogRef.componentInstance.hint = 'For experienced candidates only. Freshers / Blue collar need not to fill. There are only 20 Industries as shown below. So choose any 3 from below.';
        break;
      case 'SUBINDUSTRY':
        if (!this.searchParams.credentials.subIndustry) {
          this.searchParams.credentials.subIndustry = new Array<string>();
        }
        if (!this.autocompleteItemsForSubIndustory) {
          this.autocompleteItemsForSubIndustory = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.searchParams.credentials.subIndustry;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForSubIndustory;
        this.dialogRef.componentInstance.rawCredentials = this.filteredRawCredentials;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Sub Industry';
        this.dialogRef.componentInstance.hint = 'For experienced candidates only. Freshers / Blue collar need not to fill. Choose any 3 from below.';
        break;
      case 'SUBJECTEXPERTISE':
        if (!this.searchParams.credentials.subjectExpertise) {
          this.searchParams.credentials.subjectExpertise = new Array<string>();
        }
        if (!this.autocompleteItemsForSubjectExperties) {
          this.autocompleteItemsForSubjectExperties = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.searchParams.credentials.subjectExpertise;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForSubjectExperties;
        this.dialogRef.componentInstance.rawCredentials = this.filteredRawCredentials;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Subject Expertise';
        this.dialogRef.componentInstance.hint = 'Subject expertise include knowledge from books and learning from teachers - This can include degree subjects and certification';
        break;
      case 'SKILL':
        if (!this.searchParams.credentials.talents) {
          this.searchParams.credentials.talents = new Array<string>();
        }
        if (!this.autocompleteItemsForSkills) {
          this.autocompleteItemsForSkills = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.searchParams.credentials.talents;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForSkills;
        this.dialogRef.componentInstance.rawCredentials = this.filteredRawCredentials;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Super Skills';
        this.dialogRef.componentInstance.hint = 'Super skills are what you are naturally good at doing - For example, driving, writing, talking, people management, etc.';
        break;
      case 'TOOLS':
        if (!this.searchParams.credentials.tools) {
          this.searchParams.credentials.tools = new Array<string>();
        }
        if (!this.autocompleteItemsForTools) {
          this.autocompleteItemsForTools = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.searchParams.credentials.tools;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForTools;
        this.dialogRef.componentInstance.rawCredentials = this.filteredRawCredentials;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Tools / Software';
        this.dialogRef.componentInstance.hint = '';
        break;
      case 'LANGUAGES':
        if (!this.searchParams.credentials.spokenLanguages) {
          this.searchParams.credentials.spokenLanguages = new Array<string>();
        }
        if (!this.autocompleteItemsForLanguages) {
          this.autocompleteItemsForLanguages = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.searchParams.credentials.spokenLanguages;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForLanguages;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Spoken Language';
        this.dialogRef.componentInstance.hint = '';
        break;

      case 'CITY':
        if (!this.searchParams.searchLocation) {
          this.searchParams.searchLocation = new Array<string>();
        }
        if (!this.autocompleteItemsForCity) {
          this.autocompleteItemsForCity = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.searchParams.searchLocation;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForCity;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'City';
        break;
    }

    this.dialogRef.afterClosed().subscribe(
      result => {
        this.dialogRef = null;
        this.checkIsValid();
      }
    )
  }
  onType(event) {
    event.preventDefault();
  }


  onInputBlurred(catagory: string, $event: any) {
    switch (catagory) {
      case 'INDUSTRY':
        this.canShowIndustryHint = true;
        break;

      case 'SUBINDUSTRY':
        this.canShowsubIndustryHint = true;
        break;

      case 'SUBJECTEXPERTISE':
        this.canShowSubjectHint = true;
        break;

      case 'SKILL':
        this.canShowSkillHint = true;
        break;

      case 'TOOLS':
        this.canShowToolHint = true;
        break;

      case 'LANGUAGES':
        this.canShowLanguageHint = true;
        break;

      case 'CITY':
        this.canShowCityHint = true;
        break;

      default:
        return;
    }
    this.checkIsValid();
  }

  onInputFocused(catagory: string, $event: any) {
    switch (catagory) {
      case 'INDUSTRY':
        this.canShowIndustryHint = false;
        if (this.searchParams.credentials && this.searchParams.credentials.industry) {
          this.strLength = this.searchParams.credentials.industry.length;
        }
        else {
          this.strLength = 0;
        }
        break;

      case 'SUBINDUSTRY':
        this.canShowsubIndustryHint = false;
        if (this.searchParams.credentials && this.searchParams.credentials.subIndustry) {
          this.strLength = this.searchParams.credentials.subIndustry.length;
        }
        else {
          this.strLength = 0;
        }
        this.updateCredentials(catagory);
        break;

      case 'SUBJECTEXPERTISE':
        this.canShowSubjectHint = false;
        if (this.searchParams.credentials && this.searchParams.credentials.subjectExpertise) {
          this.strLength = this.searchParams.credentials.subjectExpertise.length;
        }
        else {
          this.strLength = 0;
        }
        this.updateCredentials(catagory);
        break;

      case 'SKILL':
        this.canShowSkillHint = false;
        if (this.searchParams.credentials && this.searchParams.credentials.talents) {
          this.strLength = this.searchParams.credentials.talents.length;
        }
        else {
          this.strLength = 0;
        }
        this.updateCredentials(catagory);
        break;

      case 'TOOLS':
        this.canShowToolHint = false;
        if (this.searchParams.credentials && this.searchParams.credentials.tools) {
          this.strLength = this.searchParams.credentials.tools.length;
        }
        else {
          this.strLength = 0;
        }
        this.updateCredentials(catagory);
        break;

      case 'LANGUAGES':
        this.canShowLanguageHint = false;
        if (this.searchParams.credentials && this.searchParams.credentials.spokenLanguages) {
          this.strLength = this.searchParams.credentials.spokenLanguages.length;
        }
        else {
          this.strLength = 0;
        }
        break;

      case 'CITY':
        this.canShowCityHint = false;
        if (this.searchParams.searchLocation) {
          this.strLength = this.searchParams.searchLocation.length;
        }
        else {
          this.strLength = 0;
        }
        break;


      default:
        return;
    }
    this.checkIsValid();
  }

  onTextChange(catagory: string, $event: any) {
    let onTextVal = $event;
    let textValArray = onTextVal.split(" ");
    let textValLen = textValArray;
    //console.log("arr length",textValLen.length);

    switch (catagory) {
      case 'INDUSTRY':
        if (textValArray.length <= 3) {
          this.onlyForAutoComplete = false;
          this.isWordIndustry = false;
        }
        else {
          this.onlyForAutoComplete = true;
          this.isWordIndustry = true;
        }
        break;

      case 'SUBINDUSTRY':
        if (textValArray.length <= 3) {
          this.onlyForAutoComplete = false;
          this.isWordSubIndustry = false;
        }
        else {
          this.onlyForAutoComplete = true;
          this.isWordSubIndustry = true;
        }
        break;

      case 'SUBJECTEXPERTISE':
        if (textValArray.length <= 3) {
          this.onlyForAutoComplete = false;
          this.isWordSubject = false;
        }
        else {
          this.onlyForAutoComplete = true;
          this.isWordSubject = true;
        }
        break;

      case 'SKILL':
        if (textValArray.length <= 3) {
          this.onlyForAutoComplete = false;
          this.isWordSkill = false;
        }
        else {
          this.onlyForAutoComplete = true;
          this.isWordSkill = true;
        }
        break;

      case 'TOOLS':
        if (textValArray.length <= 3) {
          this.onlyForAutoComplete = false;
          this.isWordTool = false;
        }
        else {
          this.onlyForAutoComplete = true;
          this.isWordTool = true;
        }
        break;

      case 'LANGUAGES':
        if (textValArray.length <= 3) {
          this.onlyForAutoComplete = false;
          this.isWordLanguage = false;
        }
        else {
          this.onlyForAutoComplete = true;
          this.isWordLanguage = true;
        }
        break;

      default:
        return;
    }


  }

  onItemAdded(catagory: string, $event: any) {

    let newValue = $event.value;
    let autocompleteItems: Array<string>;
    let modelArray: Array<string>;
    switch (catagory) {
      case 'INDUSTRY':
        autocompleteItems = this.autocompleteItemsForIndustory;
        modelArray = this.searchParams.credentials.industry;
        this.strLength = this.searchParams.credentials.industry.length;
        this.canShowIndustryHint = false;
        break;
      case 'SUBINDUSTRY':
        autocompleteItems = this.autocompleteItemsForSubIndustory;
        modelArray = this.searchParams.credentials.subIndustry;
        this.strLength = this.searchParams.credentials.subIndustry.length;
        this.canShowsubIndustryHint = false;
        break;

      case 'SUBJECTEXPERTISE':
        autocompleteItems = this.autocompleteItemsForSubjectExperties;
        modelArray = this.searchParams.credentials.subjectExpertise;
        this.strLength = this.searchParams.credentials.subjectExpertise.length;
        this.canShowSubjectHint = false;
        break;

      case 'SKILL':
        autocompleteItems = this.autocompleteItemsForSkills;
        modelArray = this.searchParams.credentials.talents;
        this.strLength = this.searchParams.credentials.talents.length;
        this.canShowSkillHint = false;
        break;

      case 'TOOLS':
        autocompleteItems = this.autocompleteItemsForTools;
        modelArray = this.searchParams.credentials.tools;
        this.canShowToolHint = false;
        break;

      case 'LANGUAGES':
        autocompleteItems = this.autocompleteItemsForLanguages;
        modelArray = this.searchParams.credentials.spokenLanguages;
        this.strLength = this.searchParams.credentials.spokenLanguages.length;
        this.canShowLanguageHint = false;
        break;

      case 'CITY':
        autocompleteItems = this.autocompleteItemsForCity;
        modelArray = this.searchParams.searchLocation;
        this.strLength = this.searchParams.searchLocation.length;
        this.canShowCityHint = false;

      default:
        return;
    }
    this.checkIsValid();
  }

  checkIsValid() {
    if ((this.searchParams.credentials.industry && this.searchParams.credentials.industry.length != 0 ||
      this.searchParams.credentials.subIndustry && this.searchParams.credentials.subIndustry.length != 0 ||
      this.searchParams.credentials.subjectExpertise && this.searchParams.credentials.subjectExpertise.length != 0 ||
      this.searchParams.credentials.tools && this.searchParams.credentials.tools.length != 0 ||
      this.searchParams.credentials.spokenLanguages && this.searchParams.credentials.spokenLanguages.length != 0)
      && this.searchParams.credentials.talents && this.searchParams.credentials.talents.length != 0) {
      this.isValid = false;
      this.onValidChange.emit(this.isValid);
      console.log("this.is valid 1005", this.isValid)
    } else {
      this.isValid = true;
      this.onValidChange.emit(this.isValid);
      // console.log(this.isValid);
    }
  }

  updateCredentials(Key) {
    if (this.searchParams.credentials && this.searchParams.credentials.industry) {
      //if (this.userProfile.past.industry.length > 0) {
      //var tempSubIndustry = [], tempSubExpertise = [], tempSkills = [], tempTools = [];
      var context = this;
      switch (Key) {
        case 'SUBINDUSTRY': {
          this.filterCredentials(this.rawItemsForSubIndustory, this.searchParams.credentials.industry, function (err, result) {
            context.autocompleteItemsForSubIndustory = result;
          });
          break;
        }
        case 'SUBJECTEXPERTISE': {
          //update subject expertise
          this.filterCredentials(this.rawItemsForSubjectExperties, this.searchParams.credentials.industry, function (err, result) {
            context.autocompleteItemsForSubjectExperties = result;
          });
          break;
        }
        case 'SKILL': {
          //update subject skills;
          this.filterCredentials(this.rawItemsForSkills, this.searchParams.credentials.industry, function (err, result) {
            context.autocompleteItemsForSkills = result;
          });
          break;
        }
        case 'TOOLS': {
          //update subject tools;
          this.filterCredentials(this.rawItemsForTools, this.searchParams.credentials.industry, function (err, result) {
            context.autocompleteItemsForTools = result;
          });
          break;
        }
      }
    }
  }


  filterCredentials(credentialArr, industryArray, filterCallback) {
    // console.log('Industry has value');
    var tempArray = [];
    this.filteredRawCredentials = [];
    if (industryArray.length == 0) {
      this.filteredRawCredentials = credentialArr;
      return credentialArr.map(cred => cred.credentialName);
    }
    var context = this;
    eachSeries(industryArray, function (industry, outerCallback) {
      if (credentialArr) {
        var task = [
          function (callback) { // Eliminate the duplicate
            var result = _.uniq(credentialArr, false, (item: any) => {
              return item.id;
            });
            callback(null, result);

          },
          function (withoutDuplicateArr, callback) { //Filter the credentials which has the industry id.
            var result = withoutDuplicateArr.filter(subInd => {
              if (subInd.industryId) {
                return (subInd.industryId.findIndex(id => id == industry) !== -1);// ? true : false;
              } else {
                return false;
              }
            });
            return callback(null, result);

          },
          function (filteredArray, callback) { // Get the credentials name array from raw credentials.
            if (filteredArray) {
              var resA = filteredArray.map(rawCred => rawCred.credentialName)
              context.filteredRawCredentials = context.filteredRawCredentials.concat(filteredArray);
              return callback(null, resA);
            } else {
              return callback(true);
            }
          }
        ]

        waterfall(task, function (err, result) {
          if (!err) {
            //Concat the array with existing one.
            tempArray = tempArray.concat(result);
            outerCallback();
          } else {
            return;
          }
        })

      }
    }, (err) => {

      if (!err) {
        //return the final result array to the callback
        tempArray = _.uniq(tempArray.sort(), true);
        return filterCallback(null, tempArray);
      } else {
        return filterCallback(true);
      }

    });

  }

  //autocomplete

  getCountryData(data) {
    let url = `/superservice/suggest_places?q=${data}`;
    this.placeList = [];
    this.accountService.getPlace(url).subscribe(
      (resp: any) => {
        let refPlaceList = resp.data;
        if (refPlaceList && refPlaceList.length > 0) {
          refPlaceList.forEach(item => {
            if (item.city && item.state && item.country) {
              this.placeList.push(item);
            }
          })
        } else {
          this.placeList = refPlaceList;
        }

      }
    )
  }

  displayFn(data: any) {
    return data ? `${data.city}, ${data.state}, ${data.country}` : '';
  }

  optionSelected(e) {
    let data = e.option.value;
    this.city = `${data.city}, ${data.state}, ${data.country}`;
    this.getAddress(this.city);
  }


}
