import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import {MatDialog, MatDialogConfig, MatDialogRef} from '@angular/material/dialog';
//import { Transition, StateService } from "ui-router-ng2"
import { CompanyServices } from 'src/app/data/service/company.services'
import { Recruiter } from 'src/app/data/service/DTOs/recruiter'
import {App} from 'src/app/app.common'
import {MapService} from "src/app/data/service/map.service";
import {MESSAGES, snakBarTimeOut} from "src/app/app.constants";
import {MatSnackBar} from '@angular/material/snack-bar';
import { SharedNavigate} from 'src/app/data/service/sharedNavigate.service';
import { CreditSerivces } from 'src/app/data/service/credit.services';
//import {UIRouter} from "ui-router-ng2";
import {REGEX} from "src/app/data/service/regex.service";
import {ErrorshowService} from "src/app/data/service/error_show.service";

@Component({
  selector: 'app-tokenfreedialog',
  templateUrl: './tokenfreedialog.component.html',
  styleUrls: ['./tokenfreedialog.component.scss']
})
export class TokenfreedialogComponent implements OnInit {

  userOrCompanyId;
  popupTokenType;
  catId;

  //state: StateService;

  constructor(private companyService:  CompanyServices,
              public ErrorshowService:ErrorshowService,
              public creditService:CreditSerivces,
              //stateService: StateService,
              private serv:SharedNavigate,
              private dialogRef: MatDialogRef<TokenfreedialogComponent>,
              //private router: UIRouter,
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
    //redirect the payment page when user dont have token
      if(type == "Individual"){
        this.catId = 'profile';
        //this.state.go('app.CredaitHome.Payment');
        this.serv.raiseEvent("me")
      }else{
        this.catId = 'company';
        //this.state.go('app.CredaitHome.CompanyPayment');
        this.serv.raiseEvent("company")
      }
      this.dialogRef.close();
  }

}
