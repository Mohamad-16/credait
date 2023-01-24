import {Component, OnInit, ViewContainerRef, Input} from '@angular/core';
import { Company } from 'src/app/data/service/DTOs/company';
import { Recruiter } from 'src/app/data/service/DTOs/recruiter';
import { CompanyServices } from 'src/app/data/service/company.services';
import { ErrorshowService } from '../../../../data/service/error_show.service';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ConfirmDialogService } from 'src/app/data/service/confirm-dialog.service';
import { AddHRDialogComponent } from '../add-hrdialog/add-hrdialog.component';
import { TokenDialogComponent } from '../tokendialog/tokendialog.component';


@Component({
  selector: 'app-recruiter-list',
  templateUrl: './recruiter-list.component.html',
  styleUrls: ['./recruiter-list.component.scss']
})
export class RecruiterListComponent implements OnInit {

  _company:Company;
  @Input()
  set company(v : Company) {
    this._company = v;
    this.recruiterList = new Array<Recruiter>();
    this.company.isAdmin = true;
    this.getRecruiterList();
  } 
  get company():Company {
    return  this._company;
  }
  @Input()
  recruiterList: Array<Recruiter>;

  @Input() isOwner;

  dialogRef: MatDialogRef<AddHRDialogComponent>;
  dialogRefToken: MatDialogRef<TokenDialogComponent>;

  isBusy: boolean;

  constructor(public dialog: MatDialog,
     public ErrorshowService:ErrorshowService,
      public vcr: ViewContainerRef,
       private companyService: CompanyServices,
        private dialogsService:ConfirmDialogService
  ) {

  }

  ngOnInit() {
    // this.openDefaultTokenDialog();
  }

  openDefaultTokenDialog(){
    const config = new MatDialogConfig();
    config.viewContainerRef = this.vcr;
    this.dialogRefToken = this.dialog.open(TokenDialogComponent, config);
    this.dialogRefToken.afterClosed().subscribe(result => {
      this.dialogRefToken = null;
    });
  }

  getRecruiterList(){
    this.recruiterList=[];
    this.isBusy = true;
    this.companyService.listRecruiter(this._company.id).subscribe(
      resp => {
        this.recruiterList = resp.recruiterList;
        this.isBusy = false;
      },
      error => {
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      }
    );
  }

  recruiterActive(recruiter,e){
    if (e.checked == true) {
      recruiter.status = "ACTIVE";
    } else {
      recruiter.status = "INACTIVE";
    }
    this.isBusy = true;
    this.companyService.activeRecruiter(recruiter.id,recruiter).subscribe(
      resp => {
        this.isBusy = false;
      },
      error => {
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      }
    );
  }

  public deleteHrList(recruiter:Recruiter) {
      this.dialogsService
          .confirm('Confirm Dialog', 'Are you sure you want to delete this?', this.vcr)
          .subscribe(res => {
            if(res){
              this.isBusy = true;
              this.companyService.deleteRecruiter(recruiter.id).subscribe(
                resp => {
                  var context= this;
                  // setTimeout(()=>{
                    context.getRecruiterList();
                    context.isBusy = false;
                  // },3000);
                },
                error => {
                  this.isBusy = false;
                  this.ErrorshowService.Showerror(error.status);
                }
              );

            }
            // console.log(res);
          });
    }


  editHRList(recruiter: Recruiter){
    const config = new MatDialogConfig();
    config.viewContainerRef = this.vcr;
    this.dialogRef = this.dialog.open(AddHRDialogComponent, config);
    this.dialogRef.componentInstance.isNewHR = false;
    this.dialogRef.componentInstance.isOwner = this.isOwner;
    this.dialogRef.componentInstance.recruiter = JSON.parse(JSON.stringify(recruiter));
    this.dialogRef.afterClosed().subscribe(result => {
      if(result){
        this.getRecruiterList();
      }
      this.dialogRef = null;
    });
  }

  addHr(){
    const config = new MatDialogConfig();
    config.viewContainerRef = this.vcr;
    this.dialogRef = this.dialog.open(AddHRDialogComponent, config);
    this.dialogRef.componentInstance.isOwner = this.isOwner;
    this.dialogRef.afterClosed().subscribe(result => {
      if(result) {
            this.getRecruiterList();      
      }
      this.dialogRef = null;
    });
  }
}
