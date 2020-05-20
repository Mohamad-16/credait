import { Component, OnInit, ViewContainerRef, Input } from '@angular/core';

import * as _ from 'underscore';
import * as eachSeries from 'async/eachSeries';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MESSAGES, snakBarTimeOut } from 'src/app/app.constants';
import { MatDialogRef, MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { AccountServices } from 'src/app/data/service/account.services';
import { ErrorshowService } from '../../../../data/service/error_show.service';

@Component({
  selector: 'Subject',
  template: `
    <div class="industry-main">
           <span class="closeBtn" (click)="done()">
           <img style="width:30px" src="../../../../../assets/images/download.png" alt="">
                </span>
    <div class="industry-select">
    <span>{{titleName}}</span>
    </div>
    <div class="choose-container">
       <div>
       <div class="input-contain" dnd-sortable-container>
    <div class="ngTagDialog" *ngFor="let inch of credentialsChoosen let i=index">
     <!--<i>{{i+1}}</i>-->
     <i class="material-icons cls" (click)="deleteIndustry(i)">close</i>
        <small>{{i+1}}</small>
     <span >{{inch}}</span>
    </div>
    </div>
        <span class="msgInti"  *ngIf="msgInitiLength == 0">You can add up to {{3 - msgInitiLength}} {{titleName}}</span>
        <span class="msgInti"  *ngIf="msgInitiLength > 0 && msgInitiLength <=2">You can add {{3 - msgInitiLength}} more {{initMsgName}}</span>
           <span class="msgInti"  *ngIf="msgInitiLength == 3">You added 3 {{titleName}}</span>
       </div>
       <!--<div>-->
       <!--<button name="done" mat-raised-button color="primary" (click)="done()">Done</button>-->
<!--</div>-->
    
    <!--[disabled]="isBtnDone"-->
    
    </div>
    <div class="panel-window">
    <mat-card>
    <form action="">
    <mat-form-field class="mySearch">
    <input matInput name="search" placeholder="Search {{titleName}}" [(ngModel)]="searchText" (input)="search()">
        </mat-form-field>

    <button style="width: 130px;" name="add" mat-raised-button color="primary" *ngIf="canShowAdd" (click)="add()">Suggest</button>
    <!-- <span class="msgInitHelp" *ngIf="catagory == 'PSUBJECT'" md-tooltip="Yet you didn't find the match. Try in Passionate activities/sports.">
                      <i style="color:#683091;cursor: pointer;font-size: 12px;">Need help?</i>
                    </span>
                    -->
    </form>
    <div class="card-panel">
        <div class="col-md-3 col-xs-12 col-sm-4 ph-5" *ngFor="let credential of credentialsList">
            <button mat-button class="md-primary" (click)="getChoosenindustry(credential)">
                {{credential}}
            </button> </div>
    </div>
    </mat-card>
    </div>
    </div>
<app-progress-spinner [spinnerStatus]="isBusy"></app-progress-spinner>
  `,
  styleUrls: ['./dream-credential.component.scss']
})
export class DreamSubject implements OnInit{
  searchBtn = false;
  public editable: any;
  public addDisabled: boolean;
  searchText: string;
  isBtnDone: boolean = true;
  canShowAdd: boolean;
  catagory: string;
  titleName:string;
  credentials: Array<any>;
  isBusy: boolean;
  msgInitiLength:any;
  initMsgName:string;  
  rawCredentials: Array<any>;
  meaningArray : Array<any>;  

  _credentialsList: Array<string>;
  get credentialsList(): Array<string> {
    return (this._credentialsList) ? this._credentialsList : this._credentialsList = ((this.credentials) ? JSON.parse(JSON.stringify(this.credentials)) : new Array<string>());
  }
  set credentialsList(v: Array<string>) {
    this._credentialsList = v;
  }

  public credentialsChoosen: Array<any> = [];

  if(credentialsChoosen) {
    this.isBtnDone = false;
  }

  constructor(private dialogRef: MatDialogRef<DreamSubject>,
              private accountService: AccountServices,
              public ErrorshowService:ErrorshowService,
              private snackBar: MatSnackBar) {
  }


  ngOnInit(){
    this.msgInitiLength = this.credentialsChoosen.length;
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

  deleteIndustry(index) {
    this.credentialsChoosen.splice(index, 1);
    this.msgInitiLength = this.credentialsChoosen.length;
  }

  search() {
    if (this.searchText) {
      if (this.searchText != "") {
        var searchTextInLowerCase = this.searchText.toLowerCase();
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
      }

    } else if (this.credentials) {
      this.credentialsList = JSON.parse(JSON.stringify(this.credentials));
    }

    if (!this.credentials || this.credentialsList.length == 0) {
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
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      });
  }

  getChoosenindustry(key) {
    if (!this.credentialsChoosen) {
      this.credentialsChoosen = new Array<string>();
    }
    if (this.credentialsChoosen.length < 3) {
      if (this.credentialsChoosen.indexOf(key) == -1) {
        this.credentialsChoosen.push(key);
        this.searchText='';
        this.credentialsList = JSON.parse(JSON.stringify(this.credentials));
      }

    }
    this.msgInitiLength = this.credentialsChoosen.length;
  }

}

@Component({
  selector: 'new-field-add-dialog-dream',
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
  styleUrls: ['./dream-credential.component.scss']

})
export class NewFieldAddDialogDream {

  @Input() msgIntimation: string;
  // popUpNotify:string='AFA';
  constructor(public dialogRef: MatDialogRef<NewFieldAddDialogDream>,
              public ErrorshowService:ErrorshowService,
              private accountService: AccountServices) {
  }
  onClose(flag: boolean) {
    this.dialogRef.close(flag);
  }
}


@Component({
  selector: 'app-dream-credential',
  templateUrl: './dream-credential.component.html',
  styleUrls: ['./dream-credential.component.scss']
})
export class DreamCredentialComponent implements OnInit {

  isBusy: boolean;
  public errMsg;
  dialogRef: MatDialogRef<any>;
  public strLength: number = 0;
  public onlyForAutoComplete: boolean = false;

  placeHoldersArr:any=["Ex : Cold War, Batman","Ex : Wrestling, Eating","Ex : Obesity, Rape"];
  rawPassionateSubjects: Array<Credential>
  rawPassionateSkills: Array<Credential>
  rawSocialIssues: Array<Credential>

  autocompletePassionateSubjects: Array<string>;
  autocompletePassionateSkills: Array<string>;
  autocompleteSocialIssues: Array<string>;

  selectedSubjects: Array<string>;
  selectedSkills: Array<string>;
  selectedSocialIssues: Array<string>;

  //Err Intimation IsCheck
  canShowPSubjectHint: boolean = true;
  canShowPSkillHint: boolean = true;
  canShowSIssuesHint: boolean = true;

  isWordIndustry: boolean = false;
  isWordSubIndustry: boolean = false;
  isWordSubject: boolean = false;

  public filteredRawCredentials;

  @Input()
  userProfile: any;


  constructor(public dialog: MatDialog,
    public viewContainerRef: ViewContainerRef,
    private accountService: AccountServices,
    public ErrorshowService:ErrorshowService) {
    //  this.userProfile = SharedUserProfile.userProfile;
  }

  ngOnInit() {
    //get hte list from APIs
    this.isBusy = true;
    this.accountService.listCredentials('PSUBJECT').subscribe(
      resp => {
        this.isBusy = false;
        this.rawPassionateSubjects = resp.data;
        this.autocompletePassionateSubjects = this.rawPassionateSubjects.map((cred:any) => cred.credentialName).sort();
      },
      error => {
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      }
    );

    this.accountService.listCredentials('PWORK').subscribe(
      resp => {
        this.isBusy = false;
        this.rawPassionateSkills = resp.data;
        this.autocompletePassionateSkills = this.rawPassionateSkills.map((cred:any) => cred.credentialName).sort();
      },
      error => {
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      }
    );

    this.accountService.listCredentials('SOCIALISSUES').subscribe(
      resp => {
        this.rawSocialIssues = resp.data;
        this.autocompleteSocialIssues = this.rawSocialIssues.map((cred:any) => cred.credentialName).sort();
        this.isBusy = false;

      },
      error => {
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      }
    );
    if(this.userProfile){
      this.checkLabel(this.userProfile.dreamJob.passionateSubject,0);
      this.checkLabel(this.userProfile.dreamJob.passionateWork,1);
      this.checkLabel(this.userProfile.dreamJob.socialIssues,2);
    }

  }

  onTextChange(catagory: string, $event: any) {
    let onTextVal = $event;
    let textValArray = onTextVal.split(" ");
    let textValLen = textValArray;
    switch (catagory) {
      case 'PSUBJECT':
        if (textValArray.length <= 3) {
          this.onlyForAutoComplete = false;
          this.isWordIndustry = false;
        }
        else {
          this.onlyForAutoComplete = true;
          this.isWordIndustry = true;
        }
        break;

      case 'PWORK':
        if (textValArray.length <= 3) {
          this.onlyForAutoComplete = false;
          this.isWordSubIndustry = false;
        }
        else {
          this.onlyForAutoComplete = true;
          this.isWordSubIndustry = true;
        }
        break;

      case 'SOCIALISSUES':
        if (textValArray.length <= 3) {
          this.onlyForAutoComplete = false;
          this.isWordSubject = false;
        }
        else {
          this.onlyForAutoComplete = true;
          this.isWordSubject = true;
        }
        break;

      default:
        return;
    }


  }


  onInputFocused(catagory: string, $event: any) {
    switch (catagory) {
      case 'PSUBJECT':
        this.canShowPSubjectHint = false;
        if (this.userProfile.dreamJob && this.userProfile.dreamJob.passionateSubject) {
          this.strLength = this.userProfile.dreamJob.passionateSubject.length;
        } else {
          this.strLength = 0;
        }
        // this.updateCredentials(catagory);
        break;

      case 'PWORK':
        this.canShowPSkillHint = false;
        if (this.userProfile.dreamJob && this.userProfile.dreamJob.passionateWork) {
          this.strLength = this.userProfile.dreamJob.passionateWork.length;
        } else {
          this.strLength = 0;
        }
        // this.updateCredentials(catagory);
        break;

      case 'SOCIALISSUES':
        this.canShowSIssuesHint = false;
        if (this.userProfile.dreamJob && this.userProfile.dreamJob.socialIssues) {
          this.strLength = this.userProfile.dreamJob.socialIssues.length;
        } else {
          this.strLength = 0;
        }
        // this.updateCredentials(catagory);
        break;

      default:
        return;
    }
    // this.hintMsg=false;
    // this.hintMsgsIndustry=false;
  }
  onInputBlurred(catagory: string, $event: any) {
    switch (catagory) {
      case 'PSUBJECT':
        this.canShowPSubjectHint = true;
        break;

      case 'PWORK':
        this.canShowPSkillHint = true;
        break;

      case 'SOCIALISSUES':
        this.canShowSIssuesHint = true;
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
      case 'PSUBJECT':
        // autocompleteItems = this.autocompletePassionateSubjects;
        modelArray = this.userProfile.dreamJob.passionateSubject;
        this.strLength = this.userProfile.dreamJob.passionateSubject.length;
        this.canShowPSubjectHint = false;
        break;

      case 'PWORK':
        // autocompleteItems = this.autocompletePassionateSkills;
        modelArray = this.userProfile.dreamJob.passionateWork;
        this.strLength = this.userProfile.dreamJob.passionateWork.length;
        this.canShowPSkillHint = false;
        break;

      case 'SOCIALISSUES':
        // autocompleteItems = this.autocompleteSocialIssues;
        modelArray = this.userProfile.dreamJob.socialIssues;
        this.strLength = this.userProfile.dreamJob.socialIssues.length;
        this.canShowSIssuesHint = false;
        break;


      default:
        return;
    }

    //New library add function and dialog open
   /* if (autocompleteItems.indexOf(newValue) == -1) {

      this.errMsg = 'Do you want to Add';
      let config = new MdDialogConfig();
      config.viewContainerRef = this.viewContainerRef;
      this.dialogRef = this.dialog.open(NewFieldAddDialogDream, config);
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
                this.ErrorshowService.Showerror(error.status);
                modelArray.splice(modelArray.findIndex(val => (val == newValue)), 1);
              })
          } else {
            modelArray.splice(modelArray.findIndex(val => (val == newValue)), 1);
          }
        });
    }
    else {
      this.errMsg = 'This Industry is already exits'
    }*/
  }


  dreamCredential(key) {
    
    let config = new MatDialogConfig();
    config.viewContainerRef = this.viewContainerRef;

    this.dialogRef = this.dialog.open(DreamSubject, config);
    switch (key) {
      case 'PSUBJECT':
        if (!this.userProfile.dreamJob.passionateSubject) {
          this.userProfile.dreamJob.passionateSubject = new Array<string>();
        }
        if (!this.autocompletePassionateSubjects) {
          this.autocompletePassionateSubjects = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.userProfile.dreamJob.passionateSubject;
        this.dialogRef.componentInstance.credentials = this.autocompletePassionateSubjects;
        this.dialogRef.componentInstance.rawCredentials = this.rawPassionateSubjects;
        this.dialogRef.componentInstance.catagory = key;        
        this.dialogRef.componentInstance.titleName = 'Passionate Subjects';
        this.dialogRef.componentInstance.initMsgName = 'Passionate Subject';
        break;
      case 'PWORK':
        if (!this.userProfile.dreamJob.passionateWork) {
          this.userProfile.dreamJob.passionateWork = new Array<string>();
        }
        if (!this.autocompletePassionateSkills) {
          this.autocompletePassionateSkills = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.userProfile.dreamJob.passionateWork;
        this.dialogRef.componentInstance.credentials = this.autocompletePassionateSkills;
        this.dialogRef.componentInstance.rawCredentials = this.rawPassionateSkills;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Passionate Physical Activity / Sports';
        this.dialogRef.componentInstance.initMsgName = 'Passionate Physical Activity / Sports';
        break;
      case 'SOCIALISSUES':
        if (!this.userProfile.dreamJob.socialIssues) {
          this.userProfile.dreamJob.socialIssues = new Array<string>();
        }
        if (!this.autocompleteSocialIssues) {
          this.autocompleteSocialIssues = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.userProfile.dreamJob.socialIssues;
        this.dialogRef.componentInstance.credentials = this.autocompleteSocialIssues;
        this.dialogRef.componentInstance.rawCredentials = this.rawSocialIssues;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Social Issues';
        this.dialogRef.componentInstance.initMsgName = 'Social Issues';
        break;
    }

    this.dialogRef.afterClosed().subscribe(res => this.dialogRef = null);
  }

  checkLabel(data,i){
    if(data.length){
      this.placeHoldersArr[i]='';
    }
    else{
      switch(i){
        case 0:{this.placeHoldersArr[0]="Ex : Cold War"; break; }
        case 1:{this.placeHoldersArr[1]="Ex : Wrestling, Eating";break;}
        case 2:{this.placeHoldersArr[2]="Ex : Obesity, Rape";}

      }
      
    }
  }
  // updateCredentials(Key) {
  //   if (this.userProfile.past && this.userProfile.past.industry) {
  //     //if (this.userProfile.past.industry.length > 0) {
  //       //var tempSubIndustry = [], tempSubExpertise = [], tempSkills = [], tempTools = [];
  //       var context = this;
  //       switch (Key) {
  //         case 'PSUBJECT': {
  //           this.filterCredentials(this.rawPassionateSubjects, this.userProfile.dreamJob.passionateSubject, function(err, result){
  //             context.autocompletePassionateSubjects = result;
  //           });
  //           break;
  //         }
  //         case 'PWORK': {
  //           //update subject expertise
  //           this.filterCredentials(this.rawPassionateSkills, this.userProfile.dreamJob.passionateWork, function(err, result){
  //             context.autocompletePassionateSkills = result;
  //           });
  //           break;
  //         }
  //         case 'SOCIALISSUES': {
  //           //update subject skills;
  //           this.filterCredentials(this.rawSocialIssues, this.userProfile.dreamJob.socialIssues, function(err, result){
  //             context.autocompleteSocialIssues = result;
  //           });
  //           break;
  //         }
  //       }
  //   }
  // }


  // filterCredentials(credentialArr, industryArray, filterCallback) {
  //   var tempArray = [];
  //   this.filteredRawCredentials = [];
  //   if(industryArray.length == 0){
  //     var res = credentialArr.map(cred => cred.credentialName);
  //     console.log(JSON.stringify(res));
  //     return res;
  //   }
  //   var context = this;
  //   eachSeries(industryArray, function (industry, outerCallback) {
  //     if (credentialArr) {
  //       var task = [
  //         function(callback){ //Eliminate the duplicate
  //            var result = _.uniq(credentialArr ,false, (item : any) => {
  //              return item.id;
  //            });
  //            callback(null, result);

  //         },
  //         function (withoutDuplicateArr, callback) { //Filter the credentials which has the industry id.
  //           var result = withoutDuplicateArr.filter(subInd => {
  //             return (subInd.industryId.findIndex(id => id == industry) != -1);// ? true : false;
  //           });
  //           return callback(null, result);

  //         },
  //         function (filteredArray, callback) { // Get the credentials name array from raw credentials.
  //           if (filteredArray) {
  //             var result = filteredArray.map(rawCred => rawCred.credentialName);
  //             context.filteredRawCredentials = context.filteredRawCredentials.concat(filteredArray);
  //             return callback(null, result);
  //           } else {
  //             return callback(true);
  //           }
  //         }
  //       ];

  //       waterfall(task, function (err, result) {
  //         if (!err) {
  //           //Concat the array with existing one.
  //           tempArray = tempArray.concat(result);
  //           outerCallback();
  //         } else {
  //           return;
  //         }
  //       })

  //     }
  //   }, (err) => {

  //     if (!err) {
  //       //return the final result array to the callback
  //       tempArray = _.uniq(tempArray.sort(), true);
  //       return filterCallback(null,tempArray);
  //     } else {
  //       return filterCallback(true);
  //     }

  //   });

  // }





}
