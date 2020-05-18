import { Component, OnInit, Input, ViewContainerRef, Output, EventEmitter } from '@angular/core';
import {MatDialog, MatDialogConfig, MatDialogRef} from '@angular/material/dialog';
import {UserServices} from 'src/app/data/service/user.services'
import { Recruiter } from 'src/app/data/service/DTOs/recruiter'
import {App} from 'src/app/app.common'
import { UserProfile} from 'src/app/data/service/DTOs/profile'
import {MapService} from "src/app/data/service/map.service";
import {MESSAGES, snakBarTimeOut} from "src/app/app.constants";
import {MatSnackBar} from '@angular/material/snack-bar';
//import {UIRouter} from "ui-router-ng2";
import { CreditSerivces } from 'src/app/data/service/credit.services';
import {REGEX} from "src/app/data/service/regex.service";
import {ErrorshowService} from "src/app/data/service/error_show.service";
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-checkout-address',
  templateUrl: './checkout-address.component.html',
  styleUrls: ['./checkout-address.component.scss']
})
export class CheckoutAddressComponent implements OnInit {

//set the initial values for user this page
isChecked:any=false;
  isBusy:boolean;
  userName:string;
  userMobileNumber;
  userGstNumber;
  userAddress1;
  userAddress2;
  userCity;
  userState;
  userCountry = "India";
  userPincode;
  billingOrderId: any;
  billingRegisterForm: FormGroup;
  stateAry;
  selectedState;


  constructor(public dialog: MatDialog,public ErrorshowService:ErrorshowService,
              //private router: UIRouter,
              public dialogRef: MatDialogRef<CheckoutAddressComponent>,
              private userService: UserServices,
              private creditServices: CreditSerivces,
              private formBuilder: FormBuilder,
              public vcr: ViewContainerRef,
              private snackBar:MatSnackBar
              )
  {
     
  }

  ngOnInit() {

    this.billingRegisterForm = this.formBuilder.group({
      userName: ['', Validators.required],
      userMobileNumber: ['', Validators.required],
      userAddress1: ['', Validators.required],
      userAddress2: [''],
      userCity: ['', Validators.required],
      userGstNumber: [''],
      userState: ['', Validators.required],
      userCountry: ['', Validators.required],
      userPincode: ['', Validators.required],
     });

     //this state array
  this.stateAry = [
    { id: 1, name: 'Andra Pradesh' },
    { id: 2, name: 'Arunachal Pradesh' },
    { id: 3, name: 'Assam' },
    { id: 4, name: 'Bihar' },
    { id: 5, name: 'Chhattisgarh' },
    { id: 6, name: 'Goa' },
    { id: 7, name: 'Gujarat' },
    { id: 8, name: 'Haryana' },
    { id: 9, name: 'Himachal Pradesh' },
    { id: 10, name: 'Jammu and Kashmir' },
    { id: 11, name: 'Jharkhand' },
    { id: 12, name: 'Karnataka' },
    { id: 13, name: 'Kerala' },
    { id: 14, name: 'Madya Pradesh' },
    { id: 15, name: 'Maharashtra' },
    { id: 16, name: 'Manipur' },
    { id: 17, name: 'Meghalaya' },
    { id: 18, name: 'Mizoram' },
    { id: 19, name: 'Nagaland' },
    { id: 20, name: 'Orissa' },
    { id: 21, name: 'Punjab' },
    { id: 22, name: 'Rajasthan' },
    { id: 23, name: 'Sikkim' },
    { id: 24, name: 'Tamil Nadu' },
    { id: 25, name: 'Telagana' },
    { id: 26, name: 'Tripura' },
    { id: 27, name: 'Uttaranchal' },
    { id: 28, name: 'Uttar Pradesh' },
    { id: 29, name: 'West Bengal' }
    
  ];

   //default set the state value in the array list
  this.billingRegisterForm.get('userState').setValue("Tamil Nadu");

   //default set the billing address
  let reqData = {
    userId:localStorage.getItem('userId')
  }
  this.getUserBillingDetails(reqData);

  }

  done() {
    this.dialogRef.close();
  }

  //this function get user details and allocated the profile values.
  getUserDetails(){

    this.isBusy = true;
    //this perticular functino get user details 
    this.userService.getUserProfile().subscribe(
        (resp:any) => {

            if(resp.user != ""){

              //this values fill the billing address , this values used for profile values
            this.userName =  resp.user.displayName ? resp.user.displayName : "";
            this.userMobileNumber =  resp.user.mbNo ? resp.user.mbNo : "";
            this.userGstNumber =  resp.user.gstnumber ? resp.user.gstnumber : "";
            this.userAddress1 =  resp.user.userAddress1 ? resp.user.userAddress1 : "";
            this.userAddress2 =  resp.user.userAddress2 ? resp.user.userAddress2 : "";
            let city = resp.user.location.split(',');
            this.userCity =  city[0] ? city[0] : "";
            // this.userState =  resp.user.state ? resp.user.state : "";
            // this.userCountry =  this.userCountry;
            this.userPincode =  resp.user.pincode ? resp.user.pincode : "";
            

            }
          this.isBusy = false;
        },
        error => {
          this.isBusy = false;
          this.ErrorshowService.Showerror(error.status);
        }
    );
  }


//this function get user details and allocated the profile values.
getUserBillingDetails(req){

  let data = {
    "userId": req.userId
  }
  this.isBusy = true;
  //this perticular functino get user details 
  this.creditServices.getUserBasedBillingDetails(data).subscribe(
      (resp:any) => {
          if(resp.result != ""){
            //this values fill the billing address , this values used for profile values
          this.userName =  resp.result.name ? resp.result.name : "";
          this.userMobileNumber =  resp.result.mobileNo ? resp.result.mobileNo : "";
          this.userAddress1 =  resp.result.addressline1 ? resp.result.addressline1 : "";
          this.userAddress2 =  resp.result.addressline2 ? resp.result.addressline2 : "";
          this.userCity =  resp.result.city ? resp.result.city : "";
          this.userGstNumber =  resp.result.gstnumber ? resp.result.gstnumber : "";
          this.userPincode =  resp.result.pincode ? resp.result.pincode : "";
          }
        this.isBusy = false;
      },
      error => {
        this.isBusy = false;
        this.ErrorshowService.Showerror(error.status);
      }
  );
}


  useProfileAddress(event){

    if(event.checked){

    
      //this function called for checked the checkbox and fill the values 
    this.getUserDetails();
   

    }else{
      //this empty value allocated for if you unchecked the checkbox 
      // this.userName = "";
      // this.userMobileNumber = "";
      // this.userGstNumber = "";
      // this.userAddress1 = "";
      // this.userAddress2 = "";
      // this.userCity = "";
      // this.userState = "";
      // this.userCountry = "";
      // this.userPincode =  "";

      //this billing address allocated for if you unchecked the checkbox
      let reqData = {
        userId:localStorage.getItem('userId')
      }
      this.getUserBillingDetails(reqData);
    }

  }

  get getAllBillingValue(){
    return this.billingRegisterForm.value;
  }

  addBillingAddress(){

    var data = {
      "orderId": this.billingOrderId,
      "billingAddress": {
        "name": this.userName,
        "phone": this.userMobileNumber,
        "pincode":this.userPincode,
        "addresLine1": this.userAddress1,
        "line2": this.userAddress2,
        "city": this.userCity,
        "gstnumber": this.userGstNumber,
        "state": this.getAllBillingValue.userState,
        "country": this.userCountry
      }
    } 

    // stop here if form is invalid
    if (this.billingRegisterForm.invalid) {
      this.snackBar.open(MESSAGES.msg.ALERT39, null, {duration: snakBarTimeOut});
      return;
    }

    //this function called for add the billing address to payment user
    this.creditServices.addPaymentBillingAddress(data).subscribe(
      (resp:any) => {
        if(resp.statusMessage == "Success"){
          this.dialogRef.close({returnOrderData : resp });
        }
      
      },
      error => {
      }
    )


  }


}
