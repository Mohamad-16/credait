import { Component, OnInit, Input } from '@angular/core';
import {MatDialog, MatDialogConfig, MatDialogRef} from '@angular/material/dialog';
import { Credentials } from 'src/app/data/service/DTOs/search-list';

@Component({
  selector: 'app-credential-show-popup',
  templateUrl: './credential-show-popup.component.html',
  styleUrls: ['./credential-show-popup.component.scss'],
  inputs: ['industries', 'subIndustries', 'subExp', 'talents', 'tools', 'languages', 'traits', 'passSub', 'passWork', 'socialIssues']

 
})


export class CredentialShowPopupComponent implements OnInit {

  public credentials: any;
  public dreamJob: any;
  public traitMatrix: any[];
  constructor(public dialogRef: MatDialogRef<any>) { }

  industries() {
    var val = '';
    if (!this.credentials || !this.credentials.industry){
      return val;
    }
    for(var i = 0; i <= this.credentials.industry.length-1; i++)
    {
        if(i === 0){
          val += this.credentials.industry[i];
        }
        else
        {
          val += ', ' + this.credentials.industry[i];
        }

    }
    return val;
  }

  subIndustries() {
    var val = '';
    if (!this.credentials || !this.credentials.subIndustry){
      return val;
    }
    for(var i = 0; i <= this.credentials.subIndustry.length-1; i++)
    {
        if(i === 0){
          val += this.credentials.subIndustry[i];
        }
        else
        {
          val += ', ' + this.credentials.subIndustry[i];
        }

    }
    return val;
  }

  subExp() {
    var val = '';
    if (!this.credentials || !this.credentials.subjectExpertise){
      return val;
    }
    for(var i = 0; i <= this.credentials.subjectExpertise.length-1; i++)
    {
        if(i === 0){
          val += this.credentials.subjectExpertise[i];
        }
        else
        {
          val += ', ' + this.credentials.subjectExpertise[i];
        }

    }
    return val;
  }

  talents() {
    var val = '';
    if (!this.credentials || !this.credentials.talents){
      return val;
    }
    for(var i = 0; i <= this.credentials.talents.length-1; i++)
    {
        if(i === 0){
          val += this.credentials.talents[i];
        }
        else
        {
          val += ', ' + this.credentials.talents[i];
        }

    }
    return val;
  }

  tools() {
    var val = '';
    if (!this.credentials || !this.credentials.tools){
      return val;
    }
    for(var i = 0; i <= this.credentials.tools.length-1; i++)
    {
        if(i === 0){
          val += this.credentials.tools[i];
        }
        else
        {
          val += ', ' + this.credentials.tools[i];
        }

    }
    return val;
  }
  
  languages() {
    var val = '';
    if (!this.credentials || !this.credentials.spokenLanguages){
      return val;
    }
    for(var i = 0; i <= this.credentials.spokenLanguages.length-1; i++)
    {
        if(i === 0){
          val += this.credentials.spokenLanguages[i];
        }
        else
        {
          val += ', ' + this.credentials.spokenLanguages[i];
        }
    }
    return val;
  }
  
  traits() {
    var val = '';
    if (!this.traitMatrix){
      return val;
    }
    for(var i = 0; i <= this.traitMatrix.length-1; i++)
    {
        if(i === 0){
          val += this.traitMatrix[i];
        }
        else
        {
          val += ', ' + this.traitMatrix[i];
        }

    }
    return val;
  }
  
  passSub() {
    var val = '';
    if (!this.dreamJob || !this.dreamJob.passionateSubject){
      return val;
    }
    for(var i = 0; i <= this.dreamJob.passionateSubject.length-1; i++)
    {
        if(i === 0){
          val += this.dreamJob.passionateSubject[i];
        }
        else
        {
          val += ', ' + this.dreamJob.passionateSubject[i];
        }
    }
    return val;
  }
  
  passWork() {
    var val = '';
    if (!this.dreamJob || !this.dreamJob.passionateWork){
      return val;
    }
    for(var i = 0; i <= this.dreamJob.passionateWork.length-1; i++)
    {
        if(i === 0){
          val += this.dreamJob.passionateWork[i];
        }
        else
        {
          val += ', ' + this.dreamJob.passionateWork[i];
        }
    }
    return val;
  }
  
  socialIssues() {
    var val = '';
    if (!this.dreamJob || !this.dreamJob.socialIssues){
      return val;
    }
    for(var i = 0; i <= this.dreamJob.socialIssues.length-1; i++)
    {
        if(i === 0){
          val += this.dreamJob.socialIssues[i];
        }
        else
        {
          val += ', ' + this.dreamJob.socialIssues[i];
        }
    }
    return val;
  }

  ngOnInit() {
  }

}
