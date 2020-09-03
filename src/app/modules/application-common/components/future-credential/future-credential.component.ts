import { Component, OnInit, ViewContainerRef, Input } from '@angular/core';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';
import { MESSAGES, snakBarTimeOut } from 'src/app/app.constants';

import * as _ from 'underscore'
import { MatSnackBar } from '@angular/material/snack-bar';
import { AccountServices } from 'src/app/data/service/account.services';
import { SharedUserProfile } from 'src/app/data/service/shared-user-profile.service';
import { Future } from 'src/app/data/service/DTOs/common';
import { ErrorshowService } from '../../../../data/service/error_show.service';
const waterfall = require('async/waterfall')
const eachSeries = require('async/eachSeries')

@Component({
  selector: 'industry',
  template: `
          <div class="industry-main">
              <span class="closeBtn" (click)="done()">
              <img style="width:20px" src="../../../../../assets/images/download.png" alt="">
                </span>
          <div class="industry-select">
          <span>{{titleName}}</span>
          </div>
          <div class="choose-container">
          <div>
          <div class="input-contain">
          <div class="ngTagDialog" *ngFor="let inch of credentialChoosen let i=index">
          <!--<i>{{i+1}}</i>-->
           <i class="material-icons cls" (click)="deleteIndustry(i)">close</i>
              <small>{{i+1}}</small>
           <span >{{inch}}</span>
          </div>
          </div>
              <span class="msgInti"  *ngIf="msgInitiLength == 0">You can add up to {{3 - msgInitiLength}} {{titleName}}</span>
              <span class="msgInti"  *ngIf="msgInitiLength > 0 && msgInitiLength <=2">You can add {{3 - msgInitiLength}} more {{InitName}}</span>         </div>
              <span class="msgInti"  *ngIf="msgInitiLength == 3">You added 3 {{titleName}}</span>
              <!--<div>-->
            <!--<button name="done" mat-raised-button color="primary" (click)="done()">Done</button>-->
         <!--</div>-->
          </div>
          
          <div class="panel-window">
          <mat-card>
          <form action="">
          <mat-form-field class="mySearch">
          <input matInput name="search" placeholder="Search {{titleName}}" [(ngModel)]="searchText" (input)="search()">

        </mat-form-field>
          <button style="width: 130px;" name="add" mat-raised-button color="primary" *ngIf="canShowAdd" (click)="add()">Suggest</button>
          <!-- <span class="msgInitHelp" *ngIf="catagory == 'INDUSTRY'" mat-tooltip="Yet you didn't find the match. Try in Subindustry.">
                  <i style="color:#683091;cursor: pointer;font-size: 12px;">Need help?</i>
                </span>
          <span class="msgInitHelp" *ngIf="catagory == 'SUBJECTEXPERTISE'" mat-tooltip="Yet you didn't find the match. Try in Super skills.">
                  <i style="color:#683091;cursor: pointer;font-size: 12px;">Need help?</i>
          </span>
          -->
          </form>
          <div class="card-panel">
              <div class="col-md-3 col-xs-12 col-sm-4 ph-5" *ngFor="let credential of credentialsList">
                  <button mat-button class="md-primary" (click)="getChoosenindustry(credential)">
                      {{credential}}
                  </button>
          </div>
          </div>
          </mat-card>
          </div>
          </div>
          <app-progress-spinner [spinnerStatus]="isBusy"></app-progress-spinner>
  `,
  styleUrls: ['./future-credential.component.scss']
})

export class FutureIndustryDialog implements OnInit{

  isBusy: boolean;
  searchBtn = false;
  public editable: any;
  public addDisabled: boolean;
  canShowAdd: boolean;
  catagory: string;  
  rawCredentials: Array<any>;
  credentials: Array<any>;
  titleName:string;
  msgInitiLength:any;
  InitName:string;
  meaningArray : Array<any>;  

  _credentialsList: Array<string>;
  get credentialsList(): Array<string> {
    return (this._credentialsList) ? this._credentialsList : this._credentialsList = ((this.credentials) ? JSON.parse(JSON.stringify(this.credentials)) : new Array<string>());

  }
  set credentialsList(v: Array<string>) {
    this._credentialsList = v;
  }
  credentialChoosen: Array<any> = [];
  isBtnDone: boolean = true;
  searchText: string;


  constructor(private dialogRef: MatDialogRef<FutureIndustryDialog>,
              public ErrorshowService:ErrorshowService,
              private accountService: AccountServices,
              private snackBar: MatSnackBar) {
  }

  deleteIndustry(index) {
    this.credentialChoosen.splice(index, 1);
    this.msgInitiLength = this.credentialChoosen.length;
  }

  ngOnInit(){
    this.msgInitiLength = this.credentialChoosen.length;
    this.getMeaningArray();
  }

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
    if (this.searchText) {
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
    if (this.credentialsList.length == 0) {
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
        this.ErrorshowService.Showerror(error.status);
        this.isBusy = false;
      });
  }

  getChoosenindustry(key) {
    if (!this.credentialChoosen) {
      this.credentialChoosen = new Array<string>();
    }
    if (this.credentialChoosen && this.credentialChoosen.length < 3) {
      if (this.credentialChoosen.indexOf(key) == -1) {
        this.credentialChoosen.push(key);
        this.searchText='';
        this.credentialsList = JSON.parse(JSON.stringify(this.credentials));
      }

    }
    this.msgInitiLength = this.credentialChoosen.length;

  }

}


@Component({
  selector: 'new-field-add-dialog-future',
  template:
  `
<div class="Newarr">
<span name="MsgInti">{{msgIntimation}}</span>
<div class="footer-btn">
    <div class="btn1-msg">  
    <button mat-raised-button color="primary" (click)="onClose(true)">Yes</button>
    </div>
    <div class="btn2-msg">
    <button mat-raised-button class="btn-2" (click)="onClose(false)">I Won't</button>
    </div>
</div>
</div>
`,
  styleUrls: ['./future-credential.component.scss']

})
export class NewFieldAddDialogFuture {

  @Input() msgIntimation: string;
  constructor(public dialogRef: MatDialogRef<NewFieldAddDialogFuture>, private accountService: AccountServices) {
  }
  onClose(flag: boolean) {
    this.dialogRef.close(flag);
  }
}

@Component({
  selector: 'app-future-credential',
  templateUrl: './future-credential.component.html',
  styleUrls: ['./future-credential.component.scss'],
  providers: [SharedUserProfile]
})
export class FutureCredentialComponent implements OnInit {

  public errMsg;
  private _userProfile: any;
  @Input()
  public set userProfile(v: any) {
    this._userProfile = v;
    this.useSameAsPast();
  }
  public get userProfile(): any {
    return this._userProfile;
  }

  public onlyForAutoComplete: boolean = true;

  @Input() isPast:boolean=false;


  dialogRef: MatDialogRef<any>;
  rawIndustries: Array<Credential>;
  rawSubIndustries: Array<Credential>;
  rawSubjectExperties: Array<Credential>;
  rawSkills: Array<Credential>;
  rawTools: Array<Credential>;

  @Input()
  public autocompleteItemsForIndustory; 
  @Input()
  public autocompleteItemsForSubIndustory;
  @Input()
  public autocompleteItemsForSubjectExperties;
  @Input()
  public autocompleteItemsForSkills;
  @Input()
  public autocompleteItemsForTools;
  public filteredRawCredentials;

  
  public strLength: number;

  //Err Intimation IsCheck
  canShowIndustryHint: boolean = true;
  canShowsubIndustryHint: boolean = true;
  canShowSubjectHint: boolean = true;
  canShowSkillHint: boolean = true;
  canShowToolHint: boolean = true;


  isWordIndustry: boolean = false;
  isWordSubIndustry: boolean = false;
  isWordSubject: boolean = false;
  isWordSkill: boolean = false;
  isWordTool: boolean = false;

  constructor(
    public dialog: MatDialog,
    public viewContainerRef: ViewContainerRef,
    private accountService: AccountServices) {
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

      default:
        return;
    }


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

      default:
        return;
    }
  }

  onInputFocused(catagory: string, $event: any) {
    switch (catagory) {
      case 'INDUSTRY':
        this.canShowIndustryHint = false;
        if (this.userProfile.future && this.userProfile.future.industry) {
          this.strLength = this.userProfile.future.industry.length;
        }
        else {
          this.strLength = 0;
        }
        break;

      case 'SUBINDUSTRY':
        this.canShowsubIndustryHint = false;
        if (this.userProfile.future && this.userProfile.future.subIndustry) {
          this.strLength = this.userProfile.future.subIndustry.length;
        }
        else {
          this.strLength = 0;
        }
        this.updateCredentials(catagory);
        break;

      case 'SUBJECTEXPERTISE':
        this.canShowSubjectHint = false;
        if (this.userProfile.future && this.userProfile.future.subjectExpertise) {
          this.strLength = this.userProfile.future.subjectExpertise.length;
        }
        else {
          this.strLength = 0;
        }
        this.updateCredentials(catagory);
        break;

      case 'SKILL':
        this.canShowSkillHint = false;
        if (this.userProfile.future && this.userProfile.future.talents) {
          this.strLength = this.userProfile.future.talents.length;
        }
        else {
          this.strLength = 0;
        }
        this.updateCredentials(catagory);
        break;

      case 'TOOLS':
        this.canShowToolHint = false;
        if (this.userProfile.future && this.userProfile.future.tools) {
          this.strLength = this.userProfile.future.tools.length;
        }
        else {
          this.strLength = 0;
        }
        this.updateCredentials(catagory);
        break;

      default:
        return;
    }

  }

  onType(event){
    event.preventDefault();
  }

  onItemAdded(catagory: string, $event: any) {

    let newValue = $event.value;

    // let autocompleteItems: Array<string>;
    let modelArray: Array<string>;
    switch (catagory) {
      case 'INDUSTRY':
        // autocompleteItems = this.autocompleteItemsForIndustory;
        modelArray = this.userProfile.future.industry;
        this.strLength = this.userProfile.future.industry.length;
        this.canShowIndustryHint = false;
        break;

      case 'SUBINDUSTRY':
        // autocompleteItems = this.autocompleteItemsForSubIndustory;
        modelArray = this.userProfile.future.subIndustry;
        this.strLength = this.userProfile.future.subIndustry.length;
        this.canShowsubIndustryHint = false;
        break;

      case 'SUBJECTEXPERTIES':
        // autocompleteItems = this.autocompleteItemsForSubjectExperties;
        modelArray = this.userProfile.future.subjectExpertise;
        this.strLength = this.userProfile.future.subjectExpertise.length;
        this.canShowSubjectHint = false;
        break;

      case 'SKILL':
        // autocompleteItems = this.autocompleteItemsForSkills;
        modelArray = this.userProfile.future.talents;
        this.strLength = this.userProfile.future.talents.length;
        this.canShowSkillHint = false;
        break;

      case 'TOOLS':
        // autocompleteItems = this.autocompleteItemsForTools;
        modelArray = this.userProfile.future.tools;
        this.strLength = this.userProfile.future.tools.length;
        this.canShowToolHint = false;
        break;

      default:
        return;
    }

    // New Libray Add function and dialog
/*    if (autocompleteItems.indexOf(newValue) == -1) {

      this.errMsg = 'Do you want to Add';
      let config = new MdDialogConfig();
      config.viewContainerRef = this.viewContainerRef;
      this.dialogRef = this.dialog.open(NewFieldAddDialogFuture, config);
      this.dialogRef.componentInstance.msgIntimation = this.errMsg;
      this.dialogRef.afterClosed().subscribe(
        result => {
          if (result == true) {
            this.accountService.addCredentials(newValue, catagory).subscribe(
              result => {
                autocompleteItems.push(newValue);
              },
              error => {
                modelArray.splice(modelArray.findIndex(val => (val == newValue)), 1);
              })
          } else {
            modelArray.splice(modelArray.findIndex(val => (val == newValue)), 1);
          }
        })
    }
    else {
      this.errMsg = 'This Industry is already exits'
    }*/
  }

  ngOnInit() {

    //get hte list from APIs
    this.accountService.listCredentials('INDUSTRY').subscribe(
      resp => {
        this.rawIndustries = resp.data;

        this.autocompleteItemsForIndustory = this.rawIndustries.map((cred:any) => cred.credentialName).sort();
      },
      error => {
      }
    );

    this.accountService.listCredentials('SUBINDUSTRY').subscribe(
      resp => {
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
  }

  useSameAsPast(event?: any): void {
    if (!this.userProfile)
      return;

    if (this.userProfile.sameCred) {
      this.userProfile.future = this.userProfile.past;
    } else {
      if(!this.userProfile.future){
        this.userProfile.future = new Future();
      }
      
      if(event){
        this.userProfile.future = new Future();
      }
    }
  }

  futureCredential(key) {
    this.updateCredentials(key);
    // let config = new MatDialogConfig();
    // config.viewContainerRef = this.viewContainerRef;
    this.dialogRef = this.dialog.open(FutureIndustryDialog);
    switch (key) {
      case 'INDUSTRY':
        if (!this.userProfile.future.industry) {
          this.userProfile.future.industry = new Array<string>();
        }
        if (!this.autocompleteItemsForIndustory) {
          this.autocompleteItemsForIndustory = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialChoosen = this.userProfile.future.industry;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForIndustory;
        this.dialogRef.componentInstance.rawCredentials = this.rawIndustries;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Industry';
        this.dialogRef.componentInstance.InitName = 'Industry';
        break;
      case 'SUBINDUSTRY':
        if (!this.userProfile.future.subIndustry) {
          this.userProfile.future.subIndustry = new Array<string>();
        }
        if (!this.autocompleteItemsForSubIndustory) {
          this.autocompleteItemsForSubIndustory = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialChoosen = this.userProfile.future.subIndustry;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForSubIndustory;
        this.dialogRef.componentInstance.rawCredentials = this.filteredRawCredentials;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Sub Industry';
        this.dialogRef.componentInstance.InitName = 'Sub Industry';
        break;
      case 'SUBJECTEXPERTISE':
        if (!this.userProfile.future.subjectExpertise) {
          this.userProfile.future.subjectExpertise = new Array<string>();
        }
        if (!this.autocompleteItemsForSubjectExperties) {
          this.autocompleteItemsForSubjectExperties = new Array<string>();
          this.filteredRawCredentials = new Array<any>();

        }
        this.dialogRef.componentInstance.credentialChoosen = this.userProfile.future.subjectExpertise;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForSubjectExperties;
        this.dialogRef.componentInstance.rawCredentials = this.filteredRawCredentials;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Subject Expertise';
        this.dialogRef.componentInstance.InitName = 'Subject Expertise';
        break;
      case 'SKILL':
        if (!this.userProfile.future.talents) {
          this.userProfile.future.talents = new Array<string>();
        }
        if (!this.autocompleteItemsForSkills) {
          this.filteredRawCredentials = new Array<any>();
          this.autocompleteItemsForSkills = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialChoosen = this.userProfile.future.talents;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForSkills;
        this.dialogRef.componentInstance.rawCredentials = this.filteredRawCredentials;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Super Skills';
        this.dialogRef.componentInstance.InitName = 'Super Skill';
        break;
      case 'TOOLS':
        if (!this.userProfile.future.tools) {
          this.userProfile.future.tools = new Array<string>();
        }
        if (!this.autocompleteItemsForTools) {
          this.filteredRawCredentials = new Array<any>();
          this.autocompleteItemsForTools = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialChoosen = this.userProfile.future.tools;
        this.dialogRef.componentInstance.credentials = this.autocompleteItemsForTools;
        this.dialogRef.componentInstance.rawCredentials = this.filteredRawCredentials;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Software / Tools';
        this.dialogRef.componentInstance.InitName = 'Software / Tool';
        break;

    }
    this.dialogRef.afterClosed().subscribe(res => this.dialogRef = null);
  }


  updateCredentials(Key) {
    if (this.userProfile.future) {
        if( !this.userProfile.future.industry)
          this.userProfile.future.industry = [];

        //var tempSubIndustry = [], tempSubExpertise = [], tempSkills = [], tempTools = [];
        var context = this;
        switch (Key) {
          case 'SUBINDUSTRY': {
            this.filterCredentials(this.rawSubIndustries, this.userProfile.future.industry, function(err, result){
              context.autocompleteItemsForSubIndustory = result;
            });
            break;
          }
          case 'SUBJECTEXPERTISE': {
            //update subject expertise
            this.filterCredentials(this.rawSubjectExperties, this.userProfile.future.industry, function(err, result){
              context.autocompleteItemsForSubjectExperties = result;
            });
            break;
          }
          case 'SKILL': {
            //update subject skills;
            this.filterCredentials(this.rawSkills, this.userProfile.future.industry, function(err, result){
              context.autocompleteItemsForSkills = result;
            });
            break;
          }
          case 'TOOLS': {
            //update subject tools;
            this.filterCredentials(this.rawTools, this.userProfile.future.industry, function(err, result){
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
      return credentialArr.map(cred => cred.credentialName);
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
              var resA = filteredArray.map(rawCred => rawCred.credentialName);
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
        return filterCallback(null,tempArray);
      } else {
        return filterCallback(true);
      }

    });

  }


}
