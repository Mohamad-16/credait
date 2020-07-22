import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import {MatDialog, MatDialogConfig, MatDialogRef} from '@angular/material/dialog';
//import { Transition, StateService } from "ui-router-ng2"
import { CompanyServices } from 'src/app/data/service/company.services'
import { Recruiter } from 'src/app/data/service/DTOs/recruiter';
import {App} from 'src/app/app.common';
import {MapService} from "src/app/data/service/map.service";
import {MESSAGES, snakBarTimeOut} from "src/app/app.constants";
import {MatSnackBar} from '@angular/material/snack-bar';
import { SharedNavigate} from 'src/app/data/service/sharedNavigate.service';
import { CreditSerivces } from 'src/app/data/service/credit.services';
//import {UIRouter} from "ui-router-ng2";
import {REGEX} from "src/app/data/service/regex.service";
import {ErrorshowService} from "src/app/data/service/error_show.service";
import { Router } from '@angular/router';


@Component({
  selector: 'app-timeexpiredtokendialog',
  templateUrl: './timeexpiredtokendialog.component.html',
  styleUrls: ['./timeexpiredtokendialog.component.scss']
})
export class TimeExpiredTokenDialogComponent implements OnInit {
  token;
  popupTokenType;
  totalSearchCount;
  activateTokenDialog;
  userOrCompanyId;
  catId;

  //state: StateService;

  constructor(private companyService:  CompanyServices,
              public ErrorshowService:ErrorshowService,
              public creditService:CreditSerivces,
              //stateService: StateService,
              private serv:SharedNavigate,
              private dialogRef: MatDialogRef<TimeExpiredTokenDialogComponent>,
              private router: Router,
              private snackBar:MatSnackBar)
  {
    //this.state = stateService;

  }

  ngOnInit() {
  }

  done() {
    this.dialogRef.close();
  }

  buyBtn(type){

    //redirect the payment page when user dont have tokenCreditSerivces
    // if(type == "Individual"){
    //   this.catId = 'profile';
    //   this.serv.raiseEvent("me")
    // }else{
    //   this.catId = 'company';
    //   this.serv.raiseEvent("company")
    // }
    // this.router.navigate(['/home/myPay',{isCategory:this.catId}])
    //  localStorage.setItem('fromSearch',this.catId);
    //  this.dialogRef.close(true);

    this.dialogRef.afterClosed().subscribe(result => {
      if(type == "Individual"){
        this.catId = 'profile';
        this.serv.raiseEvent("me")
      }else{
        this.catId = 'company';
        this.serv.raiseEvent("company")
      }
      this.router.navigate(['/home/myPay',{isCategory:this.catId}])
       localStorage.setItem('fromSearch',this.catId);
    });
      this.dialogRef.close();
  }

  assigneToken(userOrCompanyId){
    let data = {
      "type": this.popupTokenType.toUpperCase(),
      "companyId": userOrCompanyId
    };

    //this service assingne to token perticular user and active the token
    this.creditService.assigneToken(data).subscribe(
    (resp:any)=>{
    if(resp.statusMessage == "Success"){
      this.snackBar.open('Your token assinged successfully.', null, {duration: 5000});
      this.dialogRef.close(true);
    }
    },
    error=>{
      this.snackBar.open('Your token not assinged.', null, {duration: 5000});
      this.dialogRef.close();
    })

  }
}
