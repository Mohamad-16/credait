import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import {MatDialog, MatDialogConfig, MatDialogRef} from '@angular/material/dialog';

//import { CompanyServices } from 'src/app/data/services/company.services'
import { Recruiter } from 'src/app/data/service/DTOs/recruiter'
import {App} from 'src/app/app.common'
import {MapService} from "src/app/data/service/map.service";
import {MESSAGES, snakBarTimeOut} from "src/app/app.constants";
import {MatSnackBar} from '@angular/material/snack-bar';
//import {UIRouter} from "ui-router-ng2";
import {REGEX} from "src/app/data/service/regex.service";
import {ErrorshowService} from "src/app/data/service/error_show.service";
import { CompanyServices } from 'src/app/data/service/company.services';

@Component({
  selector: 'app-add-hrdialog',
  templateUrl: './add-hrdialog.component.html',
  styleUrls: ['./add-hrdialog.component.scss']
})
export class AddHRDialogComponent implements OnInit {

  @Input()
  recruiter: any = new Recruiter();
  @Input()
  isNewHR: boolean = true;
  @Input()
  companyId: string;

  @Output()
  onSave = new EventEmitter();
  errorMap: any;
  errStatusCode: any;
  isBusy: boolean=false;

  @Input() isOwner:boolean=false;
  isAdmin=false;

  constructor(private companyService:  CompanyServices,
              public ErrorshowService:ErrorshowService,
              private dialogRef: MatDialogRef<AddHRDialogComponent>,
              //private router: UIRouter,
              private snackBar:MatSnackBar)
  {
      console.log('is owner',this.isOwner)
    this.errorMap = new MapService();
    if(App.isAdmin == 'true' && !App.isAdmin){
      this.isAdmin = true
    }else{
      this.isAdmin =false;
    }
  }

  ngOnInit() {
  }

  add() {
    if (this.validateInputs(0)) {
      let companyId: string;
      if (this.companyId) {
        companyId = this.companyId;
      } else {
        companyId = App.currentCompanyId;
      }
      this.isBusy = true;
      this.companyService.addRecruiter(companyId,this.recruiter).subscribe(
          resp => {
            //If companyId has value means, it must be come from Assign recruiter component.
            //So no need to close the dialog here. Instead we trigger the event.
            if (this.companyId) {
              if (this.onSave) {
                this.onSave.emit(this.recruiter);
              }
            } else {
              var context = this;
              // setTimeout(() => {
                context.dialogRef.close(this.recruiter);
                context.isBusy = false;
              // },3000)
            }
            this.isBusy=false;
          },
          error => {
            this.isBusy = false;
            this.ErrorshowService.Showerror(error.status);
          }
      )
    }
  }
  update() {
    if (this.validateInputs(0)) {
      this.isBusy = true;
      this.companyService.editRecruiter(this.recruiter.id, this.recruiter).subscribe(
          resp => {
            var context = this;
            // setTimeout(() => {
              context.dialogRef.close(this.recruiter);
              if (context.onSave) {
                context.onSave.emit(context.recruiter);
              }
              context.isBusy = false;
            // },3000);
          },
          error => {
            this.isBusy = false;
            this.ErrorshowService.Showerror(error.status);
          }
      )
    }
  }
  isChangeGender(event){
    if(event.value){
      this.errorMap.remove("recruiterRole");
    }else {
      this.errorMap.put("recruiterRole",MESSAGES.msg["ERR54"]);
    }
  }
  validateInputs(validateCode: number): boolean{
    if (validateCode == 0){
      this.errorMap = new MapService();
    }
    if (validateCode == 0 || validateCode == 1) {
      if (this.recruiter.userEmailId == undefined
          || this.recruiter.userEmailId == null
          || this.recruiter.userEmailId == "") {
        this.errorMap.put("emailId",MESSAGES.msg["ERR2"]);
      }
      else{
        if(this.recruiter.userEmailId){
          var regexp = new RegExp(REGEX.email);
          if (!regexp.test(this.recruiter.userEmailId)) {
            this.errorMap.put("emailId",MESSAGES.msg["ERR3"]);
          }else{
            this.errorMap.remove("emailId");
          }
        }
        else{
          this.errorMap.remove("emailId");
        }
      }
    }
    if(validateCode == 0 || validateCode == 2){
      if(this.recruiter.recruiterRole == undefined
          || this.recruiter.recruiterRole == null
          || this.recruiter.recruiterRole== ""){
        this.errorMap.put("recruiterRole", MESSAGES.msg["ERR54"])
      } else {
        this.errorMap.remove("recruiterRole")
      }

    }

    if(this.errorMap.isEmpty()){
      return true;
    }else{
      return false;
    }

  }

  done() {
    this.dialogRef.close();
  }
}
