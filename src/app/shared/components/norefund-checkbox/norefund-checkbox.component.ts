import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import {MatDialog, MatDialogConfig, MatDialogRef} from '@angular/material/dialog';

import { CompanyServices } from 'src/app/data/service/company.services'
import { Recruiter } from 'src/app/data/service/DTOs/recruiter'
import {App} from 'src/app/app.common'
import {MapService} from "src/app/data/service/map.service";
import {MESSAGES, snakBarTimeOut} from "src/app/app.constants";
import {MatSnackBar} from '@angular/material/snack-bar';
//import {UIRouter} from "ui-router-ng2";
import {REGEX} from "src/app/data/service/regex.service";
import {ErrorshowService} from "src/app/data/service/error_show.service";

@Component({
  selector: 'app-norefund-checkbox',
  templateUrl: './norefund-checkbox.component.html',
  styleUrls: ['./norefund-checkbox.component.scss']
})
export class NorefundCheckboxComponent implements OnInit {

  constructor(private companyService:  CompanyServices,
              public ErrorshowService:ErrorshowService,
              public dialogRef: MatDialogRef<NorefundCheckboxComponent>,
              //private router: UIRouter,
              private snackBar:MatSnackBar)
  {
   
  }

  ngOnInit() {
  }

  done() {
    this.dialogRef.close();
  }
}
