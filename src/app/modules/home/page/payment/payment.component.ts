// import { Component, OnInit, OnDestroy, ViewContainerRef, Input, ViewChild } from '@angular/core';
// import { Transition, StateService } from "ui-router-ng2"
// import { ConfirmDialogService } from "../../services/confirm-dialog.service";
// import { CreditSerivces } from '../../services/credit.services';
// import {CheckoutAddressComponent} from "../../shared/checkout-address/checkout-address.component";
// import { NorefundCheckboxComponent } from '../../shared/norefund-checkbox/norefund-checkbox.component';
// import {MdDialog, MdDialogConfig, MdDialogRef} from '@angular/material';
// import { SharedNavigate} from '../../services/sharedNavigate.service';
// import { MdSnackBar } from "@angular/material";
// import { MESSAGES , snakBarTimeOut} from '../../app.constants';
// import { NgForm } from '@angular/forms';

// @Component({
//   selector: 'app-payment',
//   templateUrl: './payment.component.html',
//   styleUrls: ['./payment.component.scss', '../../../assets/bootstrap/bootstrap.css', '../../../assets/base/wave3.scss']
// })
// export class PaymentComponent implements OnInit, OnDestroy {


//   dialogRef: MdDialogRef<CheckoutAddressComponent>;
//   norefundDialogRef: MdDialogRef<NorefundCheckboxComponent>;
//   state: StateService;

//   token_num = 0;
//   totalAmt = 0;
//   promocode = "";
//   catId;
//   i = 0;
//   orderObj;
//   billingOrderId;
//   checkboxVal:boolean = false;
//   paymentBtnShow:boolean = false;
//   readonly:boolean = false;
//   isFreeToken:boolean = false;

//   constructor(private trans: Transition,
//     private creditServices: CreditSerivces,
//     stateService: StateService,
//     private serv:SharedNavigate,
//     private snackBar: MdSnackBar,
//     public vcr: ViewContainerRef,public dialog: MdDialog) {
//       this.state = stateService;
//   }

//   // @ViewChild('frm') public userFrm: NgForm;

//   ngOnInit() {
//     document.getElementById("tabGrpSec").style.display = "none";

//   }
//   promocodeCreateOrder(){

//     this.readonly = false;
//     this.isFreeToken = false;
//     this.paymentBtnShow = false;
//     //whenever you enter the promo code next call create only new order thatswhy i consider 1
//     this.i = 0;

//     var data = {
//       "type": "INDIVIDUAL",
//       "numberOfToken": this.token_num,
//       "promoCode": this.promocode
//     }

//     if(this.promocode){
//       this.creditServices.creditAmountCalculation(data).subscribe(
//         resp => {
//           //this varibale set for amount.
//           this.totalAmt = resp.result.amount.totalAmount;
//           this.orderObj = resp;
//           if(resp.result.isPromo){
//             this.readonly = true;
//             this.token_num = resp.result.numberOfToken;
//             this.snackBar.open("Promocode added", null, {duration: snakBarTimeOut});
//           }else{
//             this.snackBar.open("invalid promocode", null, {duration: snakBarTimeOut});
//           }

//         },
//         error => {
//           if(error.error.message)
//           this.snackBar.open(error.error.message, null, {duration: snakBarTimeOut});
//         }
//       )
//     }else{
//       this.snackBar.open("Please enter valid promocode", null, {duration: snakBarTimeOut});
//     }
//   }


//   //this creditOrder function will be calculate the amont based on token number 
//   //it worked for every token chenged to UI 
//   creditOrder() {

//     var data;
//     this.readonly = false;

//     //9999//this below condition for resticted for lessthen >10000 token 
//     let value=this.token_num;
//     if (value >= 10000){
//       event.preventDefault()
//       this.token_num = parseInt(value.toString().substring(0,4));
//     }

//     if(!this.token_num)
//     return
    
//     //this condition checked for first time enter the payment check after same order object chenged only inner values
//     if (this.i == 0) {

//       data = {
//         "type": "INDIVIDUAL",
//         "numberOfToken": this.token_num,
//         "promoCode": this.promocode
//       }

//       this.creditServices.creditAmountCalculation(data).subscribe(
//         resp => {
//           //this varibale set for amount.
//           this.totalAmt = resp.result.amount.totalAmount;
//           this.i = 1;
//           this.orderObj = resp;
//           if(resp.result.isPromo){
//             this.readonly = true;
//           }
//         },
//         error => {
//         }
//       )

//     } else {

//       //this section works after edit the token fields
//       data = {
//         "orderId": this.orderObj.result.orderId,
//         "numberOfTokens": this.token_num,
//         "promoCode": this.promocode
//       }

//       this.creditServices.creditAmountCalculationEdit(data).subscribe(
//         resp => {
//           //this variable set for result Totalamount.
//           this.totalAmt = resp.result.amount.totalAmount;
//           this.i = 1;
//           this.orderObj = resp;
//           if(resp.result.isPromo){
//             this.readonly = true;
//           }
//         },
//         error => {
//         }
//       )

//     }


//   }


//   //token number and amount validation added
//   //checked box validation added
//   //once the completed all validation call the show add billing address form 
//   checkoutAddress(){

//     if(this.token_num == null || this.token_num == 0){
      
//       this.snackBar.open(MESSAGES.msg.ALERT38, null, {duration: snakBarTimeOut});

//     }else if(this.totalAmt == null){

//       this.snackBar.open(MESSAGES.msg.ALERT38, null, {duration: snakBarTimeOut});
    
//     }else if(this.checkboxVal == false){

//       const config = new MdDialogConfig();
//       config.viewContainerRef = this.vcr;
//       this.norefundDialogRef = this.dialog.open(NorefundCheckboxComponent, config);
//       this.norefundDialogRef.afterClosed().subscribe(result => {
//         this.norefundDialogRef = null;
//       });

//     }else{

//       const config = new MdDialogConfig();
//       config.viewContainerRef = this.vcr;
//       this.dialogRef = this.dialog.open(CheckoutAddressComponent, config);
//       this.dialogRef.componentInstance.billingOrderId = this.orderObj.result.orderId;
//       this.dialogRef.afterClosed().subscribe(result => {
//         if(result && result.returnOrderData && result.returnOrderData.statusMessage == "Success"){
//           this.snackBar.open(MESSAGES.msg.ALERT40, null, {duration: snakBarTimeOut});
//           this.paymentBtnShow = true;
//           if(this.orderObj.result.isPromo && this.orderObj.result.isCompleted && this.orderObj.result.amount.totalAmount == 0){
//             this.isFreeToken = true;
//           }
//         }
//         this.dialogRef = null;
//       },error=>{
//         this.snackBar.open(MESSAGES.msg.ALERT41, null, {duration: snakBarTimeOut});
//       });

//     }
  
//   }

//   sendPaymentPage(){

//     let data = {
//       "orderId": this.orderObj.result.orderId
//     }

//     this.creditServices.getPaymentDatas(data).subscribe(
//       resp => {

//         //this below code was newly create the new form and input fields with key values
//         //for fill value payment arguments
//         localStorage.setItem("paymentType","Individual")
//         const form = document.createElement('form');
//         form.method = 'post';
//         form.action = 'https://securegw.paytm.in/order/process';

//         for (const key in resp.result.paytmFormParams) {
//           if (resp.result.paytmFormParams.hasOwnProperty(key)) {
//             const hiddenField = document.createElement('input');
//             hiddenField.type = 'hidden';
//             hiddenField.name = key;
//             hiddenField.value = resp.result.paytmFormParams[key];

//             form.appendChild(hiddenField);
//           }
//         }

//         //append the form in page
//         document.body.appendChild(form);

//         //submit the payment form with payment values
//         form.submit();
        
//       },
//       error => {
//       }
//     )
//   }

//   activateFreeToken(){

//     let data = {
//       "orderId": this.orderObj.result.orderId
//     }
//     this.creditServices.userActivateFreeToken(data).subscribe(
//       resp => {
//      this.snackBar.open(resp.result.info, null, {duration: snakBarTimeOut});
//      if(resp.result.isActivate){
//       this.state.go('app.SearchCandidate');
//      }else{
//       this.catId = 'profile';
//       this.state.go('app.CredaitHome.profilePage'); 
//       this.serv.raiseEvent("me")
//      }

//       },
//       error => {
//       }
//     )
//   }

//   ngOnDestroy() {
//     let tabGrpSec = document.getElementById("tabGrpSec");
//     if(tabGrpSec){
//       tabGrpSec.style.display = "block";
//     }
//   }

//   paymentHistory(){
//     this.catId = 'profile';
//     this.state.go('app.CredaitHome.PaymentHistory');
//     this.serv.raiseEvent("me")
//   }

// }
