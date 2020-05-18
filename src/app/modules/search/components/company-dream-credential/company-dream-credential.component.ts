import { Component, OnInit, Input, ViewContainerRef,OnChanges } from '@angular/core';
import {MatDialog, MatDialogConfig, MatDialogRef} from '@angular/material/dialog';
//import { StateService } from "ui-router-ng2";

//import { CredentialsPickerDialogComponent } from 'src/app/shared/credentials-picker-dialog/credentials-picker-dialog.component'
import { SearchRequest } from 'src/app/data/service/DTOs/search'
import { AccountServices } from 'src/app/data/service/account.services'
import { MESSAGES, snakBarTimeOut} from 'src/app/app.constants'
import {ErrorshowService} from "src/app/data/service/error_show.service";
import {App} from "src/app/app.common";
import { CredentialsPickerDialogComponent } from 'src/app/modules/application-common/components/credentials-picker-dialog/credentials-picker-dialog.component';

@Component({
  selector: 'app-company-dream-credential',
  templateUrl: './company-dream-credential.component.html',
  styleUrls: ['./company-dream-credential.component.scss']
})
export class CompanyDreamCredentialComponent implements OnInit {

  @Input()
  searchParams: SearchRequest;
  isBusy: boolean = false;

  public errMsg;
  dialogRef: MatDialogRef<any>;
  public strLength:number = 0;
  public onlyForAutoComplete:boolean=false;

   //Err Intimation IsCheck
  canShowPSubjectHint:boolean=true;
  canShowPSkillHint:boolean=true;
  canShowSIssuesHint:boolean=true;

  @Input() isRecruiter:boolean;
  @Input() isHiringManager:boolean;



  isWordIndustry:boolean=false;
  isWordSubIndustry:boolean=false;
  isWordSubject:boolean=false;

  isShowCheck:boolean=true;

  autocompletePassionateSubjects: Array<string>;
  autocompletePassionateWorks: Array<string>;
  autocompleteSocialIssues: Array<string>;

  rawPassionateSubject: Array<any>;
  rawPassionateWork: Array<any>;
  rawSocialIssues: Array<any>;

  constructor(public dialog: MatDialog,
              public ErrorshowService:ErrorshowService,
              public viewContainerRef: ViewContainerRef,
              private accountService: AccountServices,
              //private state : StateService
              ) {
    this.isBusy = true;
    this.accountService.listCredentials('PSUBJECT').subscribe(
      resp => {
        this.rawPassionateSubject = resp.data;
        this.autocompletePassionateSubjects = resp.data.map(cred => cred.credentialName).sort();
        this.isBusy = false;
      }, 
      error => {
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      }
    );

    this.accountService.listCredentials('PWORK').subscribe(
      resp => {
        this.rawPassionateWork = resp.data;
        this.autocompletePassionateWorks = resp.data.map(cred => cred.credentialName).sort();
        this.isBusy = false;

      }, 
      error => {
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      }
    );

    this.accountService.listCredentials('SOCIALISSUES').subscribe(
      resp => {
        this.rawSocialIssues = resp.data;
        this.autocompleteSocialIssues = resp.data.map(cred => cred.credentialName).sort();
        this.isBusy = false;
      }, 
      error => {
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      }
    );
  }



  ngOnInit() {
    if(this.searchParams.dreamJob){
        this.checkIsValid();
    }
  }

  onTextChange(catagory: string, $event: any){
    let onTextVal=$event;
    let textValArray= onTextVal.split(" ");
    let textValLen=textValArray;
    switch (catagory){
      case 'PSUBJECT':
        if(textValArray.length <= 3){
          this.onlyForAutoComplete=false;
          this.isWordIndustry=false;
        }
        else {
          this.onlyForAutoComplete=true;
          this.isWordIndustry=true;
        }
        break;

      case 'PWORK':
        if(textValArray.length <= 3){
          this.onlyForAutoComplete=false;
          this.isWordSubIndustry=false;
        }
        else {
          this.onlyForAutoComplete=true;
          this.isWordSubIndustry=true;
        }
        break;

      case 'SOCIALISSUES':
        if(textValArray.length <= 3){
          this.onlyForAutoComplete=false;
          this.isWordSubject=false;
        }
        else {
          this.onlyForAutoComplete=true;
          this.isWordSubject=true;
        }
        break;

      default:
        return;
    }


  }


  onInputFocused(catagory: string, $event: any) {
    switch (catagory){
      case 'PSUBJECT':
        this.canShowPSubjectHint = false;
        if(this.searchParams.dreamJob && this.searchParams.dreamJob.passionateSubject){
          this.strLength = this.searchParams.dreamJob.passionateSubject.length;
        }else{
          this.strLength = 0;
        }
        break;

      case 'PWORK':
        this.canShowPSkillHint = false;
        if(this.searchParams.dreamJob && this.searchParams.dreamJob.passionateWork){        
          this.strLength=this.searchParams.dreamJob.passionateWork.length;
        }else{
          this.strLength = 0;
        }
        break;

      case 'SOCIALISSUES':
        this.canShowSIssuesHint = false;
        if(this.searchParams.dreamJob && this.searchParams.dreamJob.socialIssues){
          this.strLength=this.searchParams.dreamJob.socialIssues.length;
        }else{
          this.strLength = 0;
        }
        break;

      default:
        return;
    }
    // this.hintMsg=false;
    // this.hintMsgsIndustry=false;
    this.checkIsValid();
  }
  onInputBlurred(catagory: string, $event: any) {
    switch (catagory){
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
  onItemAdded(catagory: string, $event: any) {
    let newValue = $event;
    let autocompleteItems: Array<string>;
    let modelArray : Array<string>;
    switch (catagory) {
      case 'PSUBJECT':
        autocompleteItems = this.autocompletePassionateSubjects;
        modelArray=this.searchParams.dreamJob.passionateSubject;
        this.strLength=this.searchParams.dreamJob.passionateSubject.length;
        this.canShowPSubjectHint = false;
        break;

      case 'PWORK':
        autocompleteItems = this.autocompletePassionateWorks;
        modelArray=this.searchParams.dreamJob.passionateWork;
        this.strLength=this.searchParams.dreamJob.passionateWork.length;
        this.canShowPSkillHint = false;
        break;

      case 'SOCIALISSUES':
        autocompleteItems = this.autocompleteSocialIssues;
        modelArray=this.searchParams.dreamJob.socialIssues;
        this.strLength=this.searchParams.dreamJob.socialIssues.length;
        this.canShowSIssuesHint = false;
        break;


      default:
        return;
    }

  }

  checkIsValid(){``
    let keys = Object.keys(this.searchParams.dreamJob);
    let validInputCount = 0;
    keys.forEach(element => {
      if(this.searchParams.dreamJob[element].length >0){
        validInputCount++;
      }
    });

    if (validInputCount >= 1 ) {
      this.isShowCheck= false;
    } else {
      this.isShowCheck = true;
    }
  }
  onType(event){
    event.preventDefault();
  }

  showCredential(key) {
    let config = new MatDialogConfig();
    config.viewContainerRef = this.viewContainerRef;

    this.dialogRef = this.dialog.open(CredentialsPickerDialogComponent, config);
    switch(key){
      case 'PSUBJECT':
        if(!this.searchParams.dreamJob.passionateSubject){
          this.searchParams.dreamJob.passionateSubject = new Array<string>();
        }
        if(!this.autocompletePassionateSubjects){
          this.autocompletePassionateSubjects = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.searchParams.dreamJob.passionateSubject;
        this.dialogRef.componentInstance.credentials = this.autocompletePassionateSubjects;
        this.dialogRef.componentInstance.rawCredentials = this.rawPassionateSubject;
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Passionate Subject';
        break;
      case 'PWORK':
        if(!this.searchParams.dreamJob.passionateWork){
          this.searchParams.dreamJob.passionateWork = new Array<string>();
        }
        if(!this.autocompletePassionateWorks){
          this.autocompletePassionateWorks = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.searchParams.dreamJob.passionateWork;
        this.dialogRef.componentInstance.credentials = this.autocompletePassionateWorks;
        this.dialogRef.componentInstance.rawCredentials = this.rawPassionateWork;        
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Passionate PA / Sports';
        break;
      case 'SOCIALISSUES':
        if(!this.searchParams.dreamJob.socialIssues){
          this.searchParams.dreamJob.socialIssues = new Array<string>();
        }
        if(!this.autocompleteSocialIssues){
          this.autocompleteSocialIssues = new Array<string>();
        }
        this.dialogRef.componentInstance.credentialsChoosen = this.searchParams.dreamJob.socialIssues;
        this.dialogRef.componentInstance.credentials = this.autocompleteSocialIssues;
        this.dialogRef.componentInstance.rawCredentials = this.rawSocialIssues;        
        this.dialogRef.componentInstance.catagory = key;
        this.dialogRef.componentInstance.titleName = 'Social Issues';
        break;
    }

    this.dialogRef.afterClosed().subscribe(
        res=>{
          this.dialogRef = null;
          this.checkIsValid();
        }
    );
  }
}
