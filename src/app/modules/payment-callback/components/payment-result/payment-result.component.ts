import { Component, OnInit } from '@angular/core';
import { SharedNavigate} from 'src/app/data/service/sharedNavigate.service';

import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-pfilter',
  templateUrl: './payment-result.component.html',
  styleUrls: ['./payment-result.component.scss', '../../../../../assets/base/bootstrap.css']
})
export class PaymentResultComponent implements OnInit {
  orderId;
  statusMsg;
  paymentMsg;
  succesMsgShow;
  isSuccess; //0 = failure , 1 = success, 2 = pending
  catId;
  constructor(private route: ActivatedRoute, private router: Router, private serv:SharedNavigate) {
    this.isSuccess = false
  }

  ngOnInit(): void {
    // this.orderId = this.getQueryParameter('orderId');
    // this.statusMsg = this.getQueryParameter('status');

    this.route.queryParams.subscribe(params => {
      this.orderId = params['orderId'];
      this.statusMsg = params['status'];
    });
    console.log(`query params `, this.orderId, this.statusMsg)
        //show message condition based
    this.succesMsgShow = 1;



    if(this.statusMsg == "TXN_SUCCESS"){

      this.paymentMsg = "Money Transfer Successful";
      this.succesMsgShow = false;
      this.isSuccess = 1;
     // $(".check-icon").show();

    }else if(this.statusMsg == "TXN_FAILURE"){

      this.paymentMsg = "Your payment has failed. Please Try Again";
     // $("#faild-box").show();

    }else if(this.statusMsg == "PENDING"){

     this.paymentMsg = "Your payment has pending";
     // $("#pending-box").show();
      this.isSuccess = 2;


    }else if(this.statusMsg == "ERROR"){

     this.paymentMsg = "Internal Error";
    // $("#faild-box").show();

    }

    //after 5sec this page redirected to home
    setTimeout(()=> {
      if(this.isSuccess === 1){
              if(JSON.parse(localStorage.getItem('socialMedia')) === 'social'){
                this.router.navigate(['/payment/callback/profile-creation'])
                localStorage.removeItem('socialMedia')
              }else if(!JSON.parse(localStorage.getItem('socialMedia'))){
                this.gotoHome();
              }
      }
      else if(this.isSuccess != 1){
        if(JSON.parse(localStorage.getItem('socialMedia')) === 'social'){
          this.router.navigate(['/payment/callback/myPay',{isCategory:'company'}]);
        }else{
          this.gotoPayment();
        }
      // if(this.isSuccess === 1){
      //   this.gotoHome();
      // }else{
      //   this.gotoPayment();
      // }
    }
    }, 5000);

  }
    gotoHome(){
      this.router.navigate(['/search'])
        // this.state.go('app.SearchCandidate');
  }

  gotoPayment(){

      //  this.state.go("app.CredaitHome.profilePage");
       let type = localStorage.getItem('paymentType')
        //redirect the payment page when user dont have token
      if(type == "Individual"){
        this.catId = 'profile';
      }else{
        this.catId = 'company';
      }
      this.router.navigate(['/payment/callback/myPay',{ isCategory: this.catId }]);
      this.serv.raiseEvent(this.catId)
      localStorage.removeItem('paymentType')
  }

}
// import { Component, OnInit, OnDestroy, ViewContainerRef, Input } from '@angular/core';
// import { ConfirmDialogService } from "../../services/confirm-dialog.service";
// import { CreditSerivces } from '../../services/credit.services';

// import {MdDialog, MdDialogConfig, MdDialogRef} from '@angular/material';
// import { MdSnackBar } from "@angular/material";
// import { SharedNavigate} from '../../services/sharedNavigate.service';
// import { MESSAGES , snakBarTimeOut} from '../../app.constants';
// import {Router, ActivatedRoute, Params,NavigationCancel} from '@angular/router';
// declare var jquery:any;
// declare var $ :any;

// @Component({
//   selector: 'app-payment-callback',
//   templateUrl: './payment-callback.component.html',
//   styleUrls: ['./payment-callback.component.scss', '../../../assets/bootstrap/bootstrap.css', '../../../assets/base/wave3.scss']
// })
// export class PaymentCallbackComponent implements OnInit, OnDestroy {

//   orderId;
//   statusMsg;
//   state: StateService;
//   paymentMsg;
//   catId;
//   succesMsgShow:boolean;


//   constructor(private trans: Transition,
//     private creditServices: CreditSerivces,
//     stateService: StateService,
//     private serv:SharedNavigate,
//     private snackBar: MdSnackBar,
//     public vcr: ViewContainerRef,public dialog: MdDialog,private router:Router) {
//       this.state = this.trans.router.stateService;
//     }


//   ngOnInit() {

//     //show message condition based
//     this.succesMsgShow = true;

//     //get query sting value
//     this.orderId = this.getQueryParameter('orderId');
//     this.statusMsg = this.getQueryParameter('status');

//     if(this.statusMsg == "TXN_SUCCESS"){

//       this.paymentMsg = "Money Transfer Successful";
//       this.succesMsgShow = false;
//       $(".check-icon").show();

//     }else if(this.statusMsg == "TXN_FAILURE"){

//       this.paymentMsg = "Your payment has failed. Please try again";
//       $("#faild-box").show();

//     }else if(this.statusMsg == "PENDING"){

//      this.paymentMsg = "Your payment has PENDING.";
//      $("#pending-box").show();

//     }else if(this.statusMsg == "ERROR"){

//      this.paymentMsg = "Internal Error";
//      $("#faild-box").show();

//     }

//     //after 5sec this page redirected to home
//     setTimeout(()=> {
//       if(this.statusMsg == "TXN_SUCCESS"){
//         this.gotoHome();
//       }else{
//         this.gotoPayment();
//       }
//     }, 5000);

//   }

//   gotoHome(){
//         this.state.go('app.SearchCandidate');
//   }

//   gotoPayment(){

//       //  this.state.go("app.CredaitHome.profilePage");
//        let type = localStorage.getItem('paymentType')
//         //redirect the payment page when user dont have token
//       if(type == "Individual"){
//         this.catId = 'profile';
//         this.state.go('app.CredaitHome.Payment');
//         this.serv.raiseEvent("me")
//       }else{
//         this.catId = 'company';
//         this.state.go('app.CredaitHome.CompanyPayment');
//         this.serv.raiseEvent("company")
//       }
//       localStorage.removeItem('paymentType')

//   }

//   //get query parameter using this function
//   private getQueryParameter(key: string): string {
//     // const parameters = new URLSearchParams(window.location.search);
//     // return parameters.get(key);
//     var url = new URL(window.location.href);
//     return url.searchParams.get(key);
//   }

//   ngOnDestroy() {
//   }

// }
