import { Component, OnInit, OnDestroy, ViewContainerRef, Input } from '@angular/core';
//import { Transition, StateService } from "ui-router-ng2"
import { ConfirmDialogService } from "src/app/data/service/confirm-dialog.service";
import { PagerService } from "src/app/data/service/pagination.service"
import { CreditSerivces } from "src/app/data/service/credit.services"
import { MESSAGES , snakBarTimeOut} from 'src/app/app.constants';
import { MatSnackBar } from "@angular/material/snack-bar";
import { SharedNavigate} from 'src/app/data/service/sharedNavigate.service';
import { Router, ActivatedRoute } from '@angular/router';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-payment-history',
  templateUrl: './payment-history.component.html',
  //styleUrls: ['./payment-history.component.scss', '../../../assets/bootstrap/bootstrap.css', '../../../assets/base/wave3.scss']
  styleUrls: ['./payment-history.component.scss']

})
export class PaymentHistoryComponent implements OnInit, OnDestroy {
  typeId: any;

  //state: StateService;

  constructor(
    //private trans: Transition,

    private creditSerivces: CreditSerivces,
    private dialogsService: ConfirmDialogService,
    private snackBar: MatSnackBar,
    private serv:SharedNavigate,
    private router:Router,
    //stateService: StateService,
    private pageservice : PagerService,private acRoute:ActivatedRoute,
    public vcr: ViewContainerRef) {
    //this.state = stateService;
  }
  paymentList = [];
  filterVal;
  selectedVal = 'All Invoice';
  pager:any = {};
  page = 1;
  offset = 0;
  searchType = '';
  count;
  limit = 5;
  catId;
  isBusy:any=false;

  ngOnInit() {
    this.typeId=this.acRoute.snapshot.params.isCategory;
    if(document.getElementById("tabGrpSec")){
      document.getElementById("tabGrpSec").style.display = "none";
    }

    this.initiallist();

    this.filterVal = [
      {
        "name": "All Invoice"
      },
      {
        "name": "Individual",
      },
      {
        "name": "Company"
      }

    ];

  }

  list(page) {
    console.log(page);

    var total = Math.ceil(this.count / this.limit);
    let result = this.pageservice.pageValidator(this.page, page, total);
    this.page = result['value'];
    if (result['result']) {
      this.initiallist();
    }
  }

  ngOnDestroy() {
    if(document.getElementById("tabGrpSec")){
      document.getElementById("tabGrpSec").style.display = "Block";
    }
  }


  initiallist() {

    this.offset = this.limit * (this.page-1);
    let data = {
      "userId":localStorage.getItem('userId'),
      "searchType":this.selectedVal,
      "offset":this.offset,
      "limit":this.limit
    }

    this.creditSerivces.getPaymentHistory(data).subscribe((res:any) => {
      if(res.result[0]){
        this.count = res.result[0].totalCount;
        this.paymentList = res.result;
        this.pager = this.pageservice.getPager(this.count, this.page, this.limit);
      }
    }, err => {
      this.snackBar.open("Get payment history faield", null, {duration: snakBarTimeOut});
    });
  }

  downloadInvoice(orderIdVal){
    let data = {
      orderId : orderIdVal
    }
    // this.creditSerivces.getDownloadinvoice(data).subscribe(result => {
    //       const url = window.URL.createObjectURL(result);
    //       const a = document.createElement('a');
    //       a.setAttribute('hidden','');
    //       a.setAttribute('href',url);
    //       a.setAttribute('download',orderIdVal+'.pdf');
    //       document.body.appendChild(a);
    //       a.click();
    //       document.body.removeChild(a);

    //     }, err => {
    //   this.snackBar.open("Download invoice failed", null, {duration: snakBarTimeOut});
    // });
    this.creditSerivces.getDownloadinvoice(data).subscribe(result => saveAs(result, `invoice-${orderIdVal}.pdf`), err => {
  this.snackBar.open("Download invoice failed", null, {duration: snakBarTimeOut});
});
  }



  filterInvoiceList(){
    this.offset = 0;
    let data = {
      "userId":localStorage.getItem('userId'),
      "searchType":this.selectedVal,
      "offset":this.offset,
      "limit":this.limit
    }

    this.creditSerivces.getPaymentHistory(data).subscribe((res:any) => {
      this.count = res.result[0].totalCount;
      this.paymentList = res.result;
      this.pager = this.pageservice.getPager(this.count, this.page, this.limit);
    }, err => {
      this.snackBar.open("filter payment history faield", null, {duration: snakBarTimeOut});
    });

  }

  goBack() {
    if(localStorage.getItem('isActive') && localStorage.getItem('isActive') == 'me'){
      this.catId = 'profile';
      //this.state.go('app.CredaitHome.Payment');
      this.serv.raiseEvent("me")
    }else{
      this.catId = 'company';
      //this.state.go('app.CredaitHome.CompanyPayment');
      this.serv.raiseEvent("company")
    }
    this.router.navigate(['/home/myPay',{isCategory:this.catId}])
  }


}
