import {Component, OnInit, ViewContainerRef, Input, Output, EventEmitter} from '@angular/core';
import { Company } from 'src/app/data/service/DTOs/company';
import { CompanyServices } from 'src/app/data/service/company.services';
import { ErrorshowService } from 'src/app/data/service/error_show.service';
import { MatDialogRef, MatDialog, MatDialogConfig } from '@angular/material/dialog';
@Component({
  selector: 'company-edit-dialog',
  template:`
<div class="comopanyEdit">
<app-company-registration [company]="editableCompany" [isUpdateCompany]="isUpdateCompany" (onUpdate)="onUpdated()"></app-company-registration>
<!--(onUpdate)="onUpdated()"-->
</div>

<app-progress-spinner [spinnerStatus]="isBusy"></app-progress-spinner>
`
})

export class CompanyEditDialog {
  public isBusy: boolean;
  editableCompany: Company;
  isUpdateCompany:boolean=false;
  constructor(public dialogRef: MatDialogRef<CompanyEditDialog>, private companyService: CompanyServices, private errorShowService: ErrorshowService){
  }

  onUpdated(){
    this.companyService.editCompany(this.editableCompany).subscribe(( resp)=>{
      this.dialogRef.close(this.editableCompany);
    },
    error =>{
      this.isBusy = false;
      this.errorShowService.Showerror(error.status);
    })
  }
}


@Component({
  selector: 'app-company-profile-detail',
  templateUrl: './company-profile-detail.component.html',
  styleUrls: ['./company-profile-detail.component.scss']
})
export class CompanyProfileDetailComponent implements OnInit {

  private _company : Company;
  public get company() : Company {
    return this._company;
  }
  @Input()
  public set company(v : Company) {
    this._company = v; 
  }
  @Output()
  update: EventEmitter<any> = new EventEmitter<any>();
  
  dialogRef : MatDialogRef<CompanyEditDialog>

  constructor(public dialog: MatDialog,
              public vcr: ViewContainerRef) { }

  ngOnInit() {
  }


  CompanyEdit(){
    const config = new MatDialogConfig();
    config.viewContainerRef=this.vcr;
    this.dialogRef = this.dialog.open(CompanyEditDialog, config);
    this.dialogRef.componentInstance.editableCompany = JSON.parse(JSON.stringify(this.company));
    this.dialogRef.componentInstance.isUpdateCompany = true;
    this.dialogRef.afterClosed().subscribe(
      result =>{
        if(result){
          this.company = result;
          console.log("on update..!",result)
          this.update.emit(result);
        }
        this.dialogRef = null;
      }
    )
  }

}
