import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import {MdDialog, MdDialogConfig, MdDialogRef} from '@angular/material';
import { Transition, StateService } from "ui-router-ng2"
import { CompanyServices } from '../../services/company.services'
import { Recruiter } from '../../services/DTOs/recruiter'
import {App} from '../../app.common'
import {MapService} from "../../services/map.service";
import {MESSAGES, snakBarTimeOut} from "../../app.constants";
import {MdSnackBar} from '@angular/material';
import { SharedNavigate} from '../../services/sharedNavigate.service';
import { CreditSerivces } from '../../services/credit.services';
import {UIRouter} from "ui-router-ng2";
import {REGEX} from "../../services/regex.service";
import {ErrorshowService} from "../../services/error_show.service";

@Component({
  selector: 'app-tokendialog',
  templateUrl: './tokendialog.component.html',
  styleUrls: ['./tokendialog.component.scss']
})
export class TokenDialogComponent implements OnInit {
  token;
  popupTokenType;
  totalSearchCount;
  activateTokenDialog;
  userOrCompanyId;
  catId;

  state: StateService;

  constructor(private companyService:  CompanyServices,
              public ErrorshowService:ErrorshowService,
              public creditService:CreditSerivces,
              stateService: StateService,
              private serv:SharedNavigate,
              private dialogRef: MdDialogRef<TokenDialogComponent>,
              private router: UIRouter,private snackBar:MdSnackBar)
  {
    this.state = stateService;
   
  }

  ngOnInit() {
  }

  done() {
    this.dialogRef.close();
  }

  buyBtn(type){
    //redirect the payment page when user dont have token
      if(type == "Individual"){
        this.catId = 'profile';
        this.state.go('app.CredaitHome.Payment');
        this.serv.raiseEvent("me")
        var day =new Date()
        console.log("day>>>",day)
      }else{
        this.catId = 'company';
        this.state.go('app.CredaitHome.CompanyPayment');
        this.serv.raiseEvent("company")
      }
      this.dialogRef.close();
  }

  assigneToken(userOrCompanyId){
    let data = {
      "type": this.popupTokenType.toUpperCase(),
      "companyId": userOrCompanyId
    };

    //this service assingne to token perticular user and active the token
    this.creditService.assigneToken(data).subscribe(
    resp=>{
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
