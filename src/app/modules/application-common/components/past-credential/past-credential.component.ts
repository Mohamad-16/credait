import { Component, OnInit, ViewContainerRef, Input, ViewChild, Output, EventEmitter, ViewEncapsulation } from '@angular/core';
// import { TraitMatrixService } from '../../services/trait-matrix/trait-matrix.service';
// import { matDialog, matDialogConfig, matDialogRef, matSnackBar } from '@angular/material';

// import { SharedUserProfile } from '../../services/shared-user-profile.service'
// import { UserProfile } from '../../services/DTOs/profile'
// import { ListCredentialRequest, Credential } from '../../services/DTOs/list-credentials'
// import { AccountServices } from '../../services/account.services'
// import { ProfileSetupComponent } from "../../components/profile-setup/profile-setup.component";
// import { MESSAGES, snakBarTimeOut } from "../../app.constants";

import * as _ from 'underscore';
import {App} from "../../../../app.common";
// import {ErrorshowService} from "../../services/error_show.service";
import * as waterfall from 'async/waterfall';
import * as eachSeries from 'async/eachSeries';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorshowService } from 'src/app/data/service/error_show.service';
import { AccountServices } from 'src/app/data/service/account.services';
import { MESSAGES, snakBarTimeOut } from 'src/app/app.constants';
import { SharedUserProfile } from 'src/app/data/service/shared-user-profile.service';

@Component({
  selector: 'industry',
  template: `
      <div class="industry-main">
          <span class="closeBtn" (click)="done()">
          <img style="width:20px" src="../../../../../assets/images/download.png" alt="">
          </span>
          <div class="industry-select">
            <span>{{titleName}}</span>
            <p>{{hint}}</p>
          </div>
          <div class="info-content">
              <span>Your 1st entry should represent your best {{titleName}} and so on</span>
          </div>
          <div class="choose-container">
              <div>
                  <div class="input-contain">
                      <div class="ngTagDialog" *ngFor="let inch of credentialsChoosen let i=index">
                          <i class="material-icons cls" (click)="deleteIndustry(i)">close</i>
                          <small>{{i+1}}</small>
                          <span >{{inch}}</span>
                      </div>
                  </div>
                  <span class="msgInti"  *ngIf="msgInitiLength == 0">You can add up to {{3 - msgInitiLength}} {{titleName}}</span>
                  <span class="msgInti"  *ngIf="msgInitiLength > 0 && msgInitiLength <=2">You can add {{3 - msgInitiLength}} more {{InitName}}</span>
                  <span class="msgInti"  *ngIf="msgInitiLength == 3">You added 3 {{titleName}}</span>
              </div>
              <!--<div><button name="done" mat-raised-button color="primary" (click)="done()">Done</button></div>-->
          </div>
          <div class="panel-window">
              <mat-card>
                  <form>
                      <mat-form-field class="mySearch">
                      <mat-label>Search</mat-label>
                      <input matInput name="search" placeholder="Search {{titleName}}" [(ngModel)]="searchText" (input)="search()">
                    </mat-form-field>
                      <button name="add" mat-raised-button color="primary" *ngIf="canShowAdd" (click)="add()">Suggest</button>
                      <!--<span class="msgInitHelp" *ngIf="catagory == 'INDUSTRY' || catagory == 'SUBJECTEXPERTISE'" mat-tooltip="Yet you didn't find the match. Try in Subindustry.">
                        <i style="color:#683091;cursor: pointer;font-size: 12px;">Need help?</i>
                      </span>
                      -->
                      <!--<span class="msgInitHelp" *ngIf="catagory == 'SUBJECTEXPERTISE'" mat-tooltip="Yet you didn't find the match. Try in Super skills.">-->
                      <!--<i style="color:#683091;cursor: pointer;font-size: 12px;">Need help?</i>-->
                      <!--</span>-->
                  </form>
                  <div class="card-panel">
                      <div class="col-md-3 col-xs-12 col-sm-4 ph-5" *ngFor="let credential of credentialsList">
                          <button mat-button class="mat-primary" (click)="getChoosenindustry(credential)">
                              {{credential}}
                          </button> </div>
                  </div>
              </mat-card>
          </div>
      </div>
      <app-progress-spinner [spinnerStatus]="isBusy"></app-progress-spinner>
  `,
  styleUrls: ['./past-credential.component.scss'],


})
export class IndustryDialog implements OnInit {

  isBusy: boolean;
  searchBtn = false;
  public editable: any;
  public addDisabled: boolean;
  rawCredentials: Array<any>;
  credentials: Array<any>;
  canShowAdd: boolean;
  catagory: string;
  public credentialsChoosen: Array<any> = [];
  searchText: string;
  isBtnDone: boolean = true;
  titleName: string;
  hint: string;
  strLength: any;
  msgInitiLength: any;
  InitName:string;
  meaningArray : Array<any>;

  _credentialsList: Array<string>;
  get credentialsList(): Array<string> {
    return (this._credentialsList) ? this._credentialsList : this._credentialsList = ((this.credentials) ? JSON.parse(JSON.stringify(this.credentials)) : new Array<string>());
  }
  set credentialsList(v: Array<string>) {
    this._credentialsList = v;
  }

  deleteIndustry(index) {
    this.credentialsChoosen.splice(index, 1);
    this.msgInitiLength = this.credentialsChoosen.length;
  }

  constructor(private dialogRef: MatDialogRef<IndustryDialog>,public errorshowService:ErrorshowService, private accountService: AccountServices, private snackBar: MatSnackBar) {
  }

  ngOnInit() {
    this.msgInitiLength = this.credentialsChoosen.length;
    this.getMeaningArray();
  }
  //Meaning dictionary
  // meaningArray : { [meaning: string] : string};

  getMeaningArray(){
    this.meaningArray = [];
    eachSeries(this.rawCredentials, (credentials, callback) => {
          var result = credentials.meaning.map( meaning => {
            return { 'credentialName' : credentials.credentialName, 'meaning': meaning };
          });
          this.meaningArray = this.meaningArray.concat(result);
          callback();
        },
        (err) =>{
          if(!err){
            this.meaningArray = _.sortBy(this.meaningArray, obj => obj.credentialName);
          }
        });
  }

  search() {
    if (this.searchText && this.credentials && this.meaningArray) {
      if (this.searchText != "") {
        var searchTextInLowerCase = this.searchText.toLowerCase();

        if((this.catagory != "LANGUAGES")){ //(this.catagory != "INDUSTRY") &&
          var matchingResult = this.meaningArray.filter(cred => {
            if(cred.meaning.toLowerCase().includes(searchTextInLowerCase)){
              return true;
            }else{
              return false;
            }
          });
          this.credentialsList = _.uniq(matchingResult.map(match => match.credentialName), (arg, arg1) => {
            return arg;
          });
        }else{
          this.credentialsList = this.credentials.filter(cred => cred.toLowerCase().includes(searchTextInLowerCase));
        }

      }
    } else if (this.credentials) {
      this.credentialsList = JSON.parse(JSON.stringify(this.credentials));
    }

    if (this.credentialsList && this.credentialsList.length == 0) {
      this.canShowAdd = true;
    } else {
      this.canShowAdd = false;
    }

  }

  done() {
    this.dialogRef.close();
  }

  add() {
    this.isBusy = true;
    let libId = localStorage.getItem('libAddId');
    this.accountService.addCredentials(this.searchText, this.catagory,libId).subscribe(
        result => {
          this.snackBar.open(MESSAGES.msg.ALERT17.replace('credential',this.titleName), null, {duration: snakBarTimeOut})
          // this.credentials.push(this.searchText);
          // this.credentials = this.credentials.sort();
          // this.getChoosenindustry(this.searchText);
          this.searchText = '';
          this.search();
          this.isBusy = false;
        },
        error => {
          this.errorshowService.Showerror(error.status);
          this.isBusy=false;
        });
  }

  getChoosenindustry(key) {
    if (!this.credentialsChoosen) {
      this.credentialsChoosen = new Array<string>();
    }
    if (this.credentialsChoosen && this.credentialsChoosen.length < 3) {
      if (this.credentialsChoosen.indexOf(key) == -1) {
        this.credentialsChoosen.push(key);
        this.searchText = '';
        this.credentialsList = JSON.parse(JSON.stringify(this.credentials));
      }
      this.msgInitiLength = this.credentialsChoosen.length;
    }
  }
}

@Component({
  selector: 'new-field-add-dialog',
  template: `
      <div class="Newarr">
          <span>{{msgIntimation}}</span>
          <div class="footer-btn">
              <div class="btn1-msg">
                  <button mat-raised-button color="primary" (click)="onClose(true)">Yes</button>
              </div>
              <div class="btn2-msg">
                  <button mat-raised-button class="btn-2" (click)="onClose(false)">I Dont want</button>
              </div>
          </div>
      </div>`,
  styleUrls: ['./past-credential.component.scss']
})
export class NewFieldAddDialog {
  @Input() msgIntimation: string;
  // popUpNotify:string='AFA';
  constructor(public dialogRef: MatDialogRef<NewFieldAddDialog>, private accountService: AccountServices) {
  }
  onClose(flag: boolean) {
    this.dialogRef.close(flag);
  }
}

@Component({
  selector: 'app-past-credential',
  templateUrl: './past-credential.component.html',
  styleUrls: ['./past-credential.component.scss'],
  providers: [SharedUserProfile]
})
export class PastCredentialComponent implements OnInit {

  isBusy: boolean;
  @Input()
  userProfile: any;
  dialogRef: MatDialogRef<any>;
  public errMsg;
  public strLength: number;
  public textSpaceCount: number = 0;
  public onlyForAutoComplete: boolean = true;

  public isValid: boolean = true;
  public selectedIndustryId: any;

  public isOtherFiledValid : boolean = false;
  public isSuperSkillValid : boolean = true;


  @Output() onValidChange = new EventEmitter();
  @Output() isPastAvail = new EventEmitter();

  @Output() isOtherField = new EventEmitter();
  @Output() isSuperSkill = new EventEmitter();

  //Err Intimation IsCheck
  canShowIndustryHint: boolean = true;
  canShowsubIndustryHint: boolean = true;
  canShowSubjectHint: boolean = true;
  canShowSkillHint: boolean = true;
  canShowToolHint: boolean = true;
  canShowLanguageHint: boolean = true;

  isWordIndustry: boolean = false;
  isWordSubIndustry: boolean = false;
  isWordSubject: boolean = false;
  isWordSkill: boolean = false;
  isWordTool: boolean = false;
  isWordLanguage: boolean = false;

  public newValArr: Array<any>;
  rawIndustries: Array<Credential>;
  rawSubIndustries: Array<Credential>;
  rawSubjectExperties: Array<Credential>;
  rawSkills: Array<Credential>;
  rawTools: Array<Credential>;
  rawLanguages: Array<Credential>;

  @Input()
  public autocompleteItemsForIndustory; //= [   'Banana','beperry','Orange','Apple','Pear','Grape','Potato','Peach'];
  @Input()
  public autocompleteItemsForSubIndustory;
  @Input()
  public autocompleteItemsForSubjectExperties;
  @Input()
  public autocompleteItemsForSkills;
  @Input()
  public autocompleteItemsForTools;
  @Input()
  public autocompleteItemsForLanguages;

  public filteredRawCredentials;

  constructor(
      public dialog: MatDialog,
      public viewContainerRef: ViewContainerRef,
      private accountService: AccountServices,
      private snackBar: MatSnackBar
  ) {
    // this.userProfile = SharedUserProfile.userProfile;
    console.log("init initialize..!");
    // this.checkIsValid();
  }

  ngOnInit() {
    //get hte list from APIs
    this.accountService.listCredentials('INDUSTRY').subscribe(
        (resp) => {
          this.rawIndustries = resp.data;
          this.autocompleteItemsForIndustory = this.rawIndustries.map((cred:any) => cred.credentialName).sort();
        },
        error => {
        }
    );

    this.accountService.listCredentials('SUBINDUSTRY').subscribe(
        (resp:any) => {
          this.rawSubIndustries = resp.data;
          this.autocompleteItemsForSubIndustory = this.rawSubIndustries.map((cred:any) => cred.credentialName).sort();
        },
        error => {
        }
    );

    this.accountService.listCredentials('SUBJECTEXPERTISE').subscribe(
        resp => {
          this.rawSubjectExperties = resp.data;
          this.autocompleteItemsForSubjectExperties = this.rawSubjectExperties.map((cred:any) => cred.credentialName).sort();
        },
        error => {
        }
    );

    this.accountService.listCredentials('SKILL').subscribe(
        resp => {
          this.rawSkills = resp.data;
          this.autocompleteItemsForSkills = this.rawSkills.map((cred:any) => cred.credentialName).sort();
        },
        error => {
        }
    );

    this.accountService.listCredentials('TOOLS').subscribe(
        resp => {
          this.rawTools = resp.data;
          this.autocompleteItemsForTools = this.rawTools.map((cred:any) => cred.credentialName).sort();
        },
        error => {
        }
    );

    this.accountService.listCredentials('LANGUAGES').subscribe(
        resp => {
          this.rawLanguages = resp.data;
          this.autocompleteItemsForLanguages = this.rawLanguages.map((cred:any) => cred.credentialName).sort();
        },
        error => {
        }
    );
  }

  enableEve(data){
    this.isSuperSkill.emit(data);
  }

  onInputBlurred(catagory: string) {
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

      default:
        return;
    }
  }

  onInputFocused(catagory: string) {
    // this.pastCredential(catagory);
    switch (catagory) {
      case 'INDUSTRY':
        this.canShowIndustryHint = false;
        if (this.userProfile.past && this.userProfile.past.industry) {
          this.strLength = this.userProfile.past.industry.length;
        }
        else {
          this.strLength = 0;
        }
        break;

      case 'SUBINDUSTRY':
        this.canShowsubIndustryHint = false;
        if (this.userProfile.past && this.userProfile.past.subIndustry) {
          this.strLength = this.userProfile.past.subIndustry.length;
        }
        else {
          this.strLength = 0;
        }
        this.updateCredentials(catagory);
        break;

      case 'SUBJECTEXPERTISE':
        this.canShowSubjectHint = false;
        if (this.userProfile.past && this.userProfile.past.subjectExpertise) {
          this.strLength = this.userProfile.past.subjectExpertise.length;
        }
        else {
          this.strLength = 0;
        }
        this.updateCredentials(catagory);
        break;

      case 'SKILL':
        this.canShowSkillHint = false;
        if (this.userProfile.past && this.userProfile.past.talents) {
          this.strLength = this.userProfile.past.talents.length;
        }
        else {
          this.strLength = 0;
        }
        this.updateCredentials(catagory);
        break;

      case 'TOOLS':
        this.canShowToolHint = false;
        if (this.userProfile.past && this.userProfile.past.tools) {
          this.strLength = this.userProfile.past.tools.length;
        }
        else {
          this.strLength = 0;
        }
        this.updateCredentials(catagory);
        break;

      case 'LANGUAGES':
        this.canShowLanguageHint = false;
        if (this.userProfile.past && this.userProfile.past.spokenLanguages) {
          this.strLength = this.userProfile.past.spokenLanguages.length;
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
  onType(event){
    event.preventDefault();
  }

  onTextChange(catagory: string, $event: any) {
    let onTextVal = $event;
    let textValArray = onTextVal.split(" ");
    let textValLen = textValArray;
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
    // let autocompleteItems: Array<string>;
    let modelArray: Array<string>;
    let addedIndustry: Credential;
    switch (catagory) {
      case 'INDUSTRY':
        // autocompleteItems = this.autocompleteItemsForIndustory;
        modelArray = this.userProfile.past.industry;
        this.strLength = this.userProfile.past.industry.length;
        this.canShowIndustryHint = false;
        break;

      case 'SUBINDUSTRY':
        // autocompleteItems = this.autocompleteItemsForSubIndustory;
        modelArray = this.userProfile.past.subIndustry;
        this.strLength = this.userProfile.past.subIndustry.length;
        this.canShowsubIndustryHint = false;
        break;

      case 'SUBJECTEXPERTISE':
        // autocompleteItems = this.autocompleteItemsForSubjectExperties;
        modelArray = this.userProfile.past.subjectExpertise;
        this.strLength = this.userProfile.past.subjectExpertise.length;
        this.canShowSubjectHint = false;
        break;

      case 'SKILL':
        // autocompleteItems = this.autocompleteItemsForSkills;
        modelArray = this.userProfile.past.talents;
        this.strLength = this.userProfile.past.talents.length;
        this.canShowSkillHint = false;
        break;

      case 'TOOLS':
        // autocompleteItems = this.autocompleteItemsForTools;
        modelArray = this.userProfile.past.tools;
        this.canShowToolHint = false;
        break;

      case 'LANGUAGES':
        // autocompleteItems = this.autocompleteItemsForLanguages;
        modelArray = this.userProfile.past.spokenLanguages;
        this.strLength = this.userProfile.past.spokenLanguages.length;
        this.canShowLanguageHint = false;
        break;

      default:
        return;
    }

    this.checkIsValid();

    //new library add function
    /*  if (autocompleteItems.indexOf(newValue) == -1) {

     this.errMsg = 'Do you want to Add';
     let config = new matDialogConfig();
     config.viewContainerRef = this.viewContainerRef;
     this.dialogRef = this.dialog.open(NewFieldAddDialog, config);
     this.dialogRef.componentInstance.msgIntimation = this.errMsg;
     this.dialogRef.afterClosed().subscribe(
     result => {
     if (result == true) {
     this.isBusy = true;
     this.accountService.addCredentials(newValue, catagory).subscribe(
     result => {
     autocompleteItems.push(newValue);
     this.isBusy = false;
     },
     error => {
     this.isBusy = false;
     modelArray.splice(modelArray.findIndex(val => (val == newValue)), 1);
     this.snackBar.open(MESSAGES.msg.ERR15, null, { duration: snakBarTimeOut })

     });
     } else {
     modelArray.splice(modelArray.findIndex(val => (val == newValue)), 1);
     }
     });
     // .then(res =>{
     //   this.dialogRef =res;
     //   this.dialogRef.componentInstance.title='dharvesh'
     // })
     }
     else {
     this.errMsg = 'This Industry is already exits'
     }*/
  }
  checkIsValid() {
    if((this.userProfile.past.industry && this.userProfile.past.industry.length != 0 ||
        this.userProfile.past.subIndustry  && this.userProfile.past.subIndustry.length != 0 ||
        this.userProfile.past.subjectExpertise  && this.userProfile.past.subjectExpertise.length != 0 ||
        this.userProfile.past.tools  && this.userProfile.past.tools.length != 0 ||
        this.userProfile.past.spokenLanguages  && this.userProfile.past.spokenLanguages.length != 0)
        && this.userProfile.past.talents && this.userProfile.past.talents.length != 0){
      this.isValid = true;
      this.onValidChange.emit(this.isValid);
    }else {
      this.isValid = false;
      this.onValidChange.emit(this.isValid);
    }

    let keys = Object.keys(this.userProfile.past);
    let validInputCount = 0;
    keys.forEach(element => {
      if (this.userProfile.past[element].length > 0) {
        // console.log(this.userProfile.past[element]);
        validInputCount++;
      }
    });
    if (validInputCount >= 1) {
      this.isPastAvail.emit(true);
    } else {
      this.isPastAvail.emit(false);
    }
  }

  public tmchoosen: Array<any> = [];

  pastCredential(key) {
    this.updateCredentials(key);
    // let config = new MatDialogConfig();
    // config.viewContainerRef = this.viewContainerRef;
    this.dialogRef = this.dialog.open(IndustryDialog);
    switch (key) {
      case 'INDUSTRY':
        if (!this.userProfile.past.industry) {
          this.userProfile.past.industry = new Array<string>();
        }
        if (!this.autocompleteItemsForIndustory) {
          this.autocompleteItemsForIndustory = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.userProfile.past.industry;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForIndustory;
        this.dialogRef.componentInstance.rawCredentials = this.rawIndustries;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Industry';
        this.dialogRef.componentInstance.InitName = 'Industry';
        this.dialogRef.componentInstance.hint = 'For experienced candidates only. Freshers / Blue collar need not to fill. There are only 20 Industries as shown below. So choose any 3 from below.';
        break;
      case 'SUBINDUSTRY':
        if (!this.userProfile.past.subIndustry) {
          this.userProfile.past.subIndustry = new Array<string>();
        }
        if (!this.autocompleteItemsForSubIndustory) {
          this.autocompleteItemsForSubIndustory = new Array<string>();
          this.filteredRawCredentials = new Array<any>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.userProfile.past.subIndustry;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForSubIndustory;
        this.dialogRef.componentInstance.rawCredentials = this.filteredRawCredentials;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Sub Industry';
        this.dialogRef.componentInstance.InitName = 'Sub Industry';
        this.dialogRef.componentInstance.strLength = this.strLength;
        this.dialogRef.componentInstance.hint = '';
        break;
      case 'SUBJECTEXPERTISE':
        if (!this.userProfile.past.subjectExpertise) {
          this.userProfile.past.subjectExpertise = new Array<string>();
        }
        if (!this.autocompleteItemsForSubjectExperties) {
          this.autocompleteItemsForSubjectExperties = new Array<string>();
          this.filteredRawCredentials = new Array<any>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.userProfile.past.subjectExpertise;
        this.dialogRef.componentInstance.rawCredentials = this.filteredRawCredentials;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForSubjectExperties;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Subject Expertise';
        this.dialogRef.componentInstance.InitName = 'Subject Expertise';
        this.dialogRef.componentInstance.hint = 'Subject expertise include knowledge from books and learning from teachers - This can include degree subjects and certification';
        break;
      case 'SKILL':
        if (!this.userProfile.past.talents) {
          this.userProfile.past.talents = new Array<string>();
        }
        if (!this.autocompleteItemsForSkills) {
          this.autocompleteItemsForSkills = new Array<string>();
          this.filteredRawCredentials = new Array<any>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.userProfile.past.talents;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForSkills;
        this.dialogRef.componentInstance.rawCredentials = this.filteredRawCredentials;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Super Skills';
        this.dialogRef.componentInstance.InitName = 'Super Skill';
        this.dialogRef.componentInstance.hint = 'Super skills are what you are naturally good at doing - For example, driving, writing, talking, people management, etc.';
        break;
      case 'TOOLS':
        if (!this.userProfile.past.tools) {
          this.userProfile.past.tools = new Array<string>();
        }
        if (!this.autocompleteItemsForTools) {
          this.autocompleteItemsForTools = new Array<string>();
          this.filteredRawCredentials = new Array<any>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.userProfile.past.tools;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForTools;
        this.dialogRef.componentInstance.rawCredentials = this.filteredRawCredentials;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Software / Tools';
        this.dialogRef.componentInstance.InitName = 'Software / Tools';
        this.dialogRef.componentInstance.hint = '';
        break;
      case 'LANGUAGES':
        if (!this.userProfile.past.spokenLanguages) {
          this.userProfile.past.spokenLanguages = new Array<string>();
        }
        if (!this.autocompleteItemsForLanguages) {
          this.autocompleteItemsForLanguages = new Array<string>();
          this.filteredRawCredentials = new Array<any>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.userProfile.past.spokenLanguages;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForLanguages;
        this.dialogRef.componentInstance.rawCredentials = this.filteredRawCredentials;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Spoken Languages';
        this.dialogRef.componentInstance.InitName = 'Spoken Language';
        this.dialogRef.componentInstance.hint = '';
        break;
    }
    this.dialogRef.afterClosed().subscribe(
        result => {
          this.checkIsValid();
          this.dialogRef = null;
        }
    )


  }

  updateCredentials(Key) {

    if (this.userProfile.past) {
      if(!this.userProfile.past.industry)
        this.userProfile.past.industry = [];
      //if (this.userProfile.past.industry.length > 0) {
      //var tempSubIndustry = [], tempSubExpertise = [], tempSkills = [], tempTools = [];
      var context = this;
      switch (Key) {
        case 'SUBINDUSTRY': {
          this.filterCredentials(this.rawSubIndustries, this.userProfile.past.industry, function(err, result){
            // console.log(JSON.stringify(result));
            context.autocompleteItemsForSubIndustory = result;
          });
          break;
        }
        case 'SUBJECTEXPERTISE': {
          //update subject expertise
          this.filterCredentials(this.rawSubjectExperties, this.userProfile.past.industry, function(err, result){
            context.autocompleteItemsForSubjectExperties = result;
          });
          break;
        }
        case 'SKILL': {
          //update subject skills;
          this.filterCredentials(this.rawSkills, this.userProfile.past.industry, function(err, result){
            context.autocompleteItemsForSkills = result;
          });
          break;
        }
        case 'TOOLS': {
          //update subject tools;
          this.filterCredentials(this.rawTools, this.userProfile.past.industry, function(err, result){
            context.autocompleteItemsForTools = result;
          });
          break;
        }
      }
    }
  }


  filterCredentials(credentialArr, industryArray, filterCallback) {
    var tempArray = [];
    this.filteredRawCredentials = [];
    if(industryArray.length == 0){
      this.filteredRawCredentials = credentialArr;
      var res = credentialArr.map(cred => cred.credentialName);
      // console.log(JSON.stringify(res));
      return res;
    }
    var context = this;
    eachSeries(industryArray, function (industry, outerCallback) {
      if (credentialArr) {
        var task = [
          function(callback){ //Eliminate the duplicate
            var result = _.uniq(credentialArr ,false, (item : any) => {
              return item.id;
            });
            callback(null, result);

          },
          function (withoutDuplicateArr, callback) { //Filter the credentials which has the industry id.
            var result = withoutDuplicateArr.filter(subInd => {
              if(subInd.industryId){
                return (subInd.industryId.findIndex(id => id == industry) != -1);// ? true : false;
              }else{
                return false;
              }
            });
            return callback(null, result);

          },
          function (filteredArray, callback) { // Get the credentials name array from raw credentials.
            if (filteredArray) {
              var result = filteredArray.map(rawCred => rawCred.credentialName);
              context.filteredRawCredentials = context.filteredRawCredentials.concat(filteredArray);
              return callback(null, result);
            } else {
              return callback(true);
            }
          }
        ];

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

        context.filteredRawCredentials = _.uniq(context.filteredRawCredentials, false, (cred: any) => cred.credentialName );
        //return the final result array to the callback
        tempArray = _.uniq(tempArray.sort(), true);
        return filterCallback(null,tempArray);
      } else {
        return filterCallback(true);
      }

    });

  }
}

