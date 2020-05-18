import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import {MatDialog, MatDialogConfig, MatDialogRef} from '@angular/material/dialog';
import {MatSnackBar} from '@angular/material/snack-bar';
//import {UIRouter} from "ui-router-ng2";

import { Recruiter } from 'src/app/data/service/DTOs/recruiter'
import{ CompanyServices} from 'src/app/data/service/company.services'
import { MESSAGES, snakBarTimeOut } from 'src/app/app.constants'
import {ErrorshowService} from "src/app/data/service/error_show.service";
import {ValidationHelper} from "src/app/utils/validation-helper";

@Component({
  selector: 'app-assign-hr',
  templateUrl: './assign-hr.component.html',
  styleUrls: ['./assign-hr.component.scss']
})
export class AssignHRComponent implements OnInit {

  isShowAddHR:boolean = false;
  isValidAdd:boolean;
  @Input() masterAdmin;
  
  private _companyId : string;
  public get companyId() : string {
    return this._companyId;
  }
  public set companyId(v : string) {
    this._companyId = v;
    this.getRecruiterList();
  }
  
  rawRecruiterList: Array<any>;
  recruiterList: Array<any>;
  @Output()
  onAssign: EventEmitter<any>;

  public recruiterFilter : Recruiter;

  searchText: string;
  isBusy: boolean;

  constructor(private companyService: CompanyServices,
              public ErrorshowService:ErrorshowService,
              public dialogRef: MatDialogRef<AssignHRComponent>,
              //private router: UIRouter,
              private snackBar:MatSnackBar) {
    this.isValidAdd = true;
    this.recruiterFilter = new Recruiter();
  }

  ngOnInit() {
  }

  isShowHr(){
    this.isShowAddHR = !this.isShowAddHR;
  }

  filterBy(){
    var recruiterList =[];
    if(this.searchText){
      // this.rawRecruiterList.forEach(key =>{
      //   console.log('..............',key.userDoc)
      //   if(key && key.userDoc && key.userDoc.name){
      //     console.log('..',key.userDoc.name,this.searchText);
      //     recruiterList = this.rawRecruiterList.filter(key => key.userDoc.name.firstName+' '+key.userDoc.name.firstName.toLowerCase().includes(this.searchText.toLowerCase()))
      //   }else {
      //     console.log('frst else')
      //     recruiterList = JSON.parse(JSON.stringify(this.rawRecruiterList));
      //   }
      // });
     recruiterList = this.rawRecruiterList.filter(key => key.department.toLowerCase().includes(this.searchText.toLowerCase()))
     //  this.recruiterList = this.rawRecruiterList.filter( rec => {
     //    if(rec.userDoc && rec.user.name){
     //      console.log('rec.namee',rec.name)
     //      if(this.getFullName(rec.userDoc.name).toLowerCase().includes(this.searchText.toLowerCase())){
     //        return true;
     //      } else{
     //        return false;
     //      }
     //    }else{
     //      return false;
     //    }
     //  })
    }else{
      console.log('master else')
      recruiterList = JSON.parse(JSON.stringify(this.rawRecruiterList));
    }
    // if(ValidationHelper.isNullOrEmpty(this.searchText) ){
    //   this.recruiterList = JSON.parse(JSON.stringify(this.rawRecruiterList));
    //   return;
    // }
    // let searchResults : Array <any>=[];
    // if(this.searchText){
    //   console.log(this.searchText);
    //   searchResults = this.rawRecruiterList.filter(CompanyList => CompanyList.department.toLowerCase().includes(this.searchText.toLowerCase()));
    //   console.log(searchResults)
    // }
    // this.recruiterList =searchResults;

    this.recruiterList = recruiterList;

  }

  getFullName(name: any): string{
    try {
      return name.firstName +' '+ name.lastName;
    }catch(ex){
      return  '';
    }
  }
  assign(recruiter: any){
    this.dialogRef.close(recruiter);
    // this.snackBar.open('Your Recruiter / Hiring Manager assigned successfully', null, {duration: snakBarTimeOut})
  }

  getRecruiterList(){
    this.isBusy = true;
    this.companyService.listRecruiter(this.companyId).subscribe(
      resp => {
        this.rawRecruiterList = resp.recruiterList.map( rec => { rec.isAdmin = false; return rec; });
        console.log(this.rawRecruiterList)
        // console.log("rec list",this.rawRecruiterList);
        // //cmnd by dharvesh
        // for (let i=0;i<this.rawRecruiterList.length;i++){
        //   if(!this.rawRecruiterList[i].userDoc && !this.rawRecruiterList[i].userDoc.name){
        //     this.rawRecruiterList.push({userDoc :{name:''}})
        //   }
        // }
        this.searchText = '';
        this.filterBy();
        this.isBusy = false;
      },
      error => {
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      }
    );
    console.log(JSON.stringify(this.rawRecruiterList))
  }

  onNewRecruiterAdd(){
    this.isShowAddHR=false;
    this.dialogRef.close();
    this.snackBar.open(MESSAGES.msg.ERR56 , null , {duration : snakBarTimeOut});
    this.getRecruiterList();
  }

}
