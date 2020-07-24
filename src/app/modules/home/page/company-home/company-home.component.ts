import {Component, OnInit, ViewContainerRef, ViewChild, OnDestroy} from '@angular/core';
import * as moment from 'moment';
import { Company } from 'src/app/data/service/DTOs/company';
import { CompanyServices } from 'src/app/data/service/company.services';
import { SharedNavigate } from 'src/app/data/service/sharedNavigate.service';
import { CredaitInboxSerivces } from 'src/app/data/service/credait-inbox-service';
import { observableServices } from 'src/app/data/service/observables.services';
import { ConfirmDialogService } from 'src/app/data/service/confirm-dialog.service';
import { App } from 'src/app/app.common';
import { ActiveSearchComponent } from '../active-search/active-search.component';
import { ValidationHelper } from 'src/app/utils/validation-helper';
import { MESSAGES, snakBarTimeOut } from 'src/app/app.constants';
import { ErrorshowService } from '../../../../data/service/error_show.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CreditSerivces } from '../../../../data/service/credit.services';
import { Router } from '@angular/router';


@Component({
  selector: 'app-company-home',
  templateUrl: './company-home.component.html',
  styleUrls: ['./company-home.component.scss']
})
export class CompanyHomeComponent implements OnInit,OnDestroy {

  rawCompanyList: Array<Company>;
  companyList: Array<Company>;
  isReg=false;
  filterText: string;
  searchText: string;
  selectedCompany: Company;
  selectedCompanyName:string;
  selectedCompanyDetail: Company;
  isBusy: boolean;
  isCompanySelected:boolean=false;
  isOnClose:boolean=false;
  selectedCompanyId:string;
  // state: StateService;
  catId;
  freeToken;

  constructor(private companyService: CompanyServices,
              public ErrorshowService:ErrorshowService,
              public vcr: ViewContainerRef,
              // private trans: Transition,
              private serv:SharedNavigate,
              public creditService:CreditSerivces,
              private router:Router,
              private credaitInboxServices : CredaitInboxSerivces,
              private observableService : observableServices,
              private dialogsService: ConfirmDialogService,private route:Router,
              private snackBar:MatSnackBar)
  {
    // this.state = this.trans.router.stateService;
    // setTimeout(() =>{
    //   this.getCompanyList();
    // },2000)
    this.getCompanyList();
  }

  //Active search box height Set below
 @ViewChild('Activesearch') set content(x) {
     if(document.getElementById('tableMain')){
      document.getElementById('tableMain').style.height = "190px";
      document.getElementById('search-box-mar').style.marginTop = "10px";
     }
 }

  ngOnInit() {
  }

    ngOnDestroy(){
    App.isAdmin = '';
    }
  @ViewChild(ActiveSearchComponent) public activeSearchComponent : ActiveSearchComponent;


  getCompanyList(){
    this.isBusy = true;
    this.companyService.listCompany().subscribe(
      resp => {
        this.rawCompanyList = resp.companyList;
        this.companyList = JSON.parse(JSON.stringify(this.rawCompanyList));
        this.setCompanyProfileIfSet();
        this.isBusy = false;
      },
      error => {
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      }
    )
  }

  setCompanyProfileIfSet(){
    if(App.currentCompanyId){
      this.onCompanySelected(App.currentCompanyId);
    }else {
      //Empty
    }
  }


  buyBtn(){
    //redirect the payment page when user dont have tokenCreditSerivces
        this.catId = 'company';
        // this.state.go('app.CredaitHome.CompanyPayment');
        this.router.navigate(['/home/myPay',{isCategory:this.catId}])
        this.serv.raiseEvent("company")
  }

  filterBy(){
    if(ValidationHelper.isNullOrEmpty(this.filterText) && ValidationHelper.isNullOrEmpty(this.searchText)){
      this.companyList = JSON.parse(JSON.stringify(this.rawCompanyList));
      return;
    }
    let filterResult: Array<Company> = new Array<Company>();
    if(this.filterText){
      if(this.filterText == 'OWNER'){
        filterResult = this.rawCompanyList.filter(company => company.owner == true);
      }else if("ALL" == this.filterText){
        filterResult = JSON.parse(JSON.stringify(this.rawCompanyList));
      }else{
        filterResult = this.rawCompanyList.filter(company => company.owner == false);
      }
    }

    if(this.searchText){
      if(this.filterText){
        filterResult = filterResult.filter( company => company.companyName.toLowerCase().includes(this.searchText.toLowerCase()));
      }else{
        filterResult = this.rawCompanyList.filter( company => company.companyName.toLowerCase().includes(this.searchText.toLowerCase()));
      }
    }
    this.companyList = filterResult;

  }

  onBackPressed(){
    this.selectedCompany = null;
    this.selectedCompanyName=null;
    App.currentCompanyId = null;
    this.isCompanySelected=false;
    //this.getCompanyList();
    this.observableService.setCount(0);
  }

  onCompanySelected(id : string){
    if(id.length > 0){
      this.selectedCompany = this.companyList.find(item => item.id == id);
    }else {
      this.selectedCompany = this.companyList.find(item => item.companyName == this.selectedCompanyName)
    }
    if(!this.selectedCompany){
      return;
    }
    App.currentCompanyId = this.selectedCompany.id;
    this.selectedCompanyName=this.selectedCompany.companyName;
    this.selectedCompanyId = this.selectedCompany.id;
    this.isCompanySelected = true;
    this.isOnClose=true;
    if(this.selectedCompany.isAdmin){
      App.isAdmin = 'true';
    }

    let Data = {
      "type":"COMPANY",
      "companyId":this.selectedCompanyId
    }

    this.creditService.getSearchToken(Data).subscribe(
      (resp:any) => {
       this.freeToken = resp.result.freeToken
       let tokenTime;
       if(resp.result.assignedDate){
          tokenTime = moment(resp.result.assignedDate).add(24, 'hours').format();
          this.selectedCompany.tokenTime = tokenTime;
       }
      },
      error => {

      }
    )

    this.credaitInboxServices.credaitCount(App.currentCompanyId).subscribe(
        (resp:any) => {
          if(resp.inbox){
            // context.inboxCount = resp.inbox.unreadCount || 0;
            //App.
            //observable
            // this.observableService.setCount(resp.inbox.unreadCount);
            App.inboxCount = resp.inbox.unreadCount || '0';
          }
        },
        error => {
          App.inboxCount = '0';
          // console.log('This is a error from get count.');
        }
    );
  }


  deleteCompany():void{
    this.dialogsService
        .confirm('Confirm Dialog', 'Note: Currently active search token/s for this company will also become invalid after company deletion.', this.vcr).subscribe(
          result=>{
            if(result){
              //Delete
              this.isBusy = true;
              this.companyService.deleteCompany(App.currentCompanyId).subscribe(
                resp => {
                  var context = this;
                  // setTimeout(()=>{
                    context.isBusy = false;
                    context.rawCompanyList = context.rawCompanyList.filter(comp => comp.id != App.currentCompanyId);
                    context.companyList = JSON.parse(JSON.stringify(context.rawCompanyList));
                    context.onBackPressed();
                    context.snackBar.open(MESSAGES.msg.ERR48, null, { duration: snakBarTimeOut});
                  // },2000);

                },
                error => {
                  this.isBusy = false;
                  this.snackBar.open(MESSAGES.msg.ERR47, null, { duration: snakBarTimeOut});

                }
              )
            }
          }
        )
  }
  addCompany(){
    App.registerData = '';
    // this.state.go('app.CredaitHome.CompanyRegistrationComponent');
    //this.route.navigate(['/profile-setup/company-register']);
    this.isReg=!this.isReg;
    // alert('1')
  }
  dummy(event){
    console.log(event);
    this.isReg = !event
    // this.getCompanyList()
    this.isBusy = true;
    this.companyService.listCompany().subscribe(
      resp => {
        this.rawCompanyList = resp.companyList;
        this.companyList = JSON.parse(JSON.stringify(this.rawCompanyList));
        // this.setCompanyProfileIfSet();
        this.isBusy = false;
      },
      error => {
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      }
    )
  }
  onCompanyUpdate(result){
    console.log("on receive..!",result);
    // let comp = this.companyList.find(comp => comp.id == this.selectedCompany.id);
    // if(comp){
    //  this.companyList = JSON.parse(JSON.stringify(this.rawCompanyList));
    // }
    this.selectedCompany= this.companyList.find(comp => comp.id == result.id);
    App.currentCompanyId=result.id;
    this.selectedCompanyName = result.id.companyName;
    this.getCompanyList();
  }
}
