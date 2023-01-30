import { Component, OnInit } from '@angular/core';

import * as _ from 'underscore';
import * as waterfall from 'async/waterfall';
import * as eachSeries from 'async/eachSeries';
import { MatDialogRef } from '@angular/material/dialog';
import { AccountServices } from 'src/app/data/service/account.services';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MESSAGES, snakBarTimeOut } from 'src/app/app.constants';
import { ErrorshowService } from '../../../../data/service/error_show.service';

@Component({
  selector: 'app-credentials-picker-dialog',
  templateUrl: './credentials-picker-dialog.component.html',
  styleUrls: ['./credentials-picker-dialog.component.scss']
})
export class CredentialsPickerDialogComponent implements OnInit{

  searchBtn = false;
  public editable: any;
  public addDisabled: boolean;
  credentials: Array<string>;
  canShowAdd: boolean; 
  catagory: string; 
  public credentialsChoosen: Array<any> = [];

  searchText: string;
  isBtnDone:boolean=true;
  isBusy: boolean = false;
  isCompany:boolean;
  titleName:string;
  hint:string;
  msgInitiLength:any;
  meaningArray : Array<any>;  
  rawCredentials: Array<any>;

  _credentialsList: Array<string>;
  get credentialsList(): Array<string>
  {
    return  (this._credentialsList)? this._credentialsList: this._credentialsList = ((this.credentials)? JSON.parse(JSON.stringify(this.credentials)) : new Array<string>() );
  }
  set credentialsList(v: Array<string>){
    this._credentialsList = v;
  }

  deleteCredential(index){
      this.credentialsChoosen.splice(index,1);
      this.msgInitiLength = this.credentialsChoosen.length;
  }

  constructor(private dialogRef: MatDialogRef<CredentialsPickerDialogComponent>,
              public ErrorshowService:ErrorshowService,
              private accountService: AccountServices,
              // private state: StateService,
              private snackBar: MatSnackBar) {
  }
  ngOnInit(){
    this.msgInitiLength = this.credentialsChoosen.length;
    this.getMeaningArray()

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

  search(){
    if(this.searchText && this.credentials){
      if(this.searchText != ""){
        this.credentialsList = this.credentials.filter( cred => cred.toLowerCase().includes(this.searchText.toLowerCase()) );
      }
    }else if(this.credentials){
      this.credentialsList = JSON.parse(JSON.stringify(this.credentials));
    }

    if(this.credentialsList.length == 0 && this.titleName !== 'City'){
      this.canShowAdd = true;
    }else{
      this.canShowAdd = false;
    }

  }

  done(){
    this.dialogRef.close();
  }

  add(){
    this.isBusy= true;
    let libId = localStorage.getItem('libAddId');
    this.accountService.addCredentials(this.searchText, this.catagory,libId).subscribe(
      result =>{
        this.snackBar.open(MESSAGES.msg.ALERT17.replace('credential',this.titleName), null, {duration: snakBarTimeOut})
        // this.credentials.push(this.searchText);
        // this.credentials = this.credentials.sort();
        this.searchText = '';
        this.search();
        this.isBusy = false;
      },
      error =>
      {
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      });
  }

  getChoosenCredential(key) {
    if(!this.credentialsChoosen ){
      this.credentialsChoosen = new Array<string>();
    }
    if(this.isCompany == true){
      if ((this.credentialsChoosen.length < 1)) {
        if (this.credentialsChoosen.indexOf(key) == -1) {
          this.credentialsChoosen.push(key);
        }
        this.msgInitiLength = this.credentialsChoosen.length;
      }
    }else {
      if ((this.credentialsChoosen.length < 3)) {
        if (this.credentialsChoosen.indexOf(key) == -1) {
          this.credentialsChoosen.push(key);
          this.searchText='';
          this.credentialsList = JSON.parse(JSON.stringify(this.credentials));
        }
        this.msgInitiLength = this.credentialsChoosen.length;
      }
    }
  }
}
