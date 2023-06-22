// import { HttpClient, Response, Headers, RequestOptions } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { Observable } from 'rxjs/Rx';

import { Constants } from '../../app.constants';
import { App } from '../../app.common';
// import { Device } from './DTOs/common';
import { User } from './DTOs/user';
import { UserProfile } from './DTOs/profile';
import { LoginRequest } from './DTOs/login';
import {VerifyDigitsRequest, VerifyOtpRequest} from './DTOs/verify-otp';
import { ResendOtpRequest} from './DTOs/resend-otp';
import { ForgotPasswordRequest} from './DTOs/forgot-password';

// Import RxJs required methods
// import 'rxjs/add/operator/map';
// import 'rxjs/add/operator/catch';
// import * as http from 'selenium-webdriver/http';

import { environment } from '../../../environments/environment';
// import { HttpClient } from '@angular/common/http';
// import { RequestOptions } from '@angular/Common/http';


import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';

@Injectable({
    providedIn:'root'
})
export class UserServices {

    constructor(private http: HttpClient) {

    }

    addUser (user: User): any {
        user.userName = user.name.firstName + user.name.lastName;
        return this.http.post(Constants.baseUrl() +'/user/register', user);
    }

    loginRequest: LoginRequest;
    userLogin (userName: string, password: string, device: any = null): any {
        this.loginRequest = new LoginRequest();
        this.loginRequest.userName = userName;
        this.loginRequest.password = password;
        this.loginRequest.loginType = environment.platform;
        this.loginRequest.osType = environment.osType;
        if ( device ) {
            this.loginRequest.device = device;
        }
        return this.http.post( Constants.baseUrl() +'/user/login', this.loginRequest );
    }

    verifyOtpRequest: VerifyOtpRequest;
    verifyOtp (otp: string, mobileNo: string, cCode: string, cntNo: string, verifyType: string) {
        this.verifyOtpRequest = new VerifyOtpRequest();
        this.verifyOtpRequest.code = otp;
        this.verifyOtpRequest.mbNo = mobileNo;
        this.verifyOtpRequest.osType = environment.osType;
        this.verifyOtpRequest.verifyType = verifyType;
        if (cCode) {
            this.verifyOtpRequest.cCode = cCode;
        }
        if (cntNo) {
            this.verifyOtpRequest.cntNo = cntNo;
        }
        return this.http.post( Constants.baseUrl() +'/user/verify_otp', this.verifyOtpRequest);
    }
    verifyDigitsParam: VerifyDigitsRequest;
    verifyDigit (mobileNo: string, id: string, apiUrl: string, credentials: string) {
        this.verifyDigitsParam = new VerifyDigitsRequest();
        this.verifyDigitsParam.mobNo = mobileNo;
        this.verifyDigitsParam.id = id;
        this.verifyDigitsParam.apiUrl = apiUrl;
        this.verifyDigitsParam.credentials = credentials;
        // console.log(JSON.stringify(this.verifyDigitsParam));
        return this.http.post( Constants.baseUrl() +'/user/verify_digits', this.verifyDigitsParam);
    }

    resendOtpRequest: ResendOtpRequest;
    resendOtp(mobileNo: string, osType: string) {
        this.resendOtpRequest = new ResendOtpRequest();
        this.resendOtpRequest.mbNo = mobileNo;
        this.resendOtpRequest.osType = osType;
        return this.http.post(Constants.baseUrl() + '/user/resend_otp', this.resendOtpRequest);
    }

    forgotRequest: ForgotPasswordRequest;
    forgotPassword(userKey: string, osType: string){
        let forgotPasswordRequest = new ForgotPasswordRequest();
        forgotPasswordRequest.userName = userKey;
        forgotPasswordRequest.osType = osType;
        return this.http.post(Constants.baseUrl() + '/user/forgot_password', forgotPasswordRequest);
    }

    putUserProfile(userDetail: UserProfile){
        userDetail.osType = environment.osType;
        return  this.http.put(Constants.baseUrl() + '/user', userDetail);
    }

    getUserProfile(){
        return this.http.post( Constants.baseUrl() +'/user/profile/get', { osType: environment.osType });
    }

    changeMobileNumber(mobileNo: string){
        return this.http.post( Constants.baseUrl() +'/user/change_mobile_no', { mbNo: mobileNo,  osType: environment.osType });
    }

    changePassword(CPassword : string, newPassword : string){
        return this.http.post(Constants.baseUrl() + '/user/change_password', {currentPassword : CPassword, newPassword : newPassword,osType: environment.osType});
    }
    OTPchangePassword(userId : string, newPassword : string){
        return this.http.post(Constants.baseUrl() + '/user/change_password_for_OTP', {userId : userId, newPassword : newPassword});
    }

    deactiveAccount(deactiveAccountReason : string){
        let userID = App.userId;
        return this.http.post(Constants.baseUrl() + '/user/deactivate/'+userID, {osType: environment.osType, deactivatedReason:deactiveAccountReason});
    }

    deleteUser(userId: string){
        return this.http.delete( Constants.baseUrl() +'/user/delete/' + userId,null);
    }

    agreement( email: string){
        return this.http.post(Constants.baseUrl() + '/user/agreeLogin', { emailId: email}, null);
    }

    blockList(blockCompanyList){
        return this.http.post( Constants.baseUrl() +'/company/blocked/list',blockCompanyList);
    }

    otpSignIn(userKey: string, osType: string){
        // let forgotPasswordRequest = new ForgotPasswordRequest();

        // forgotPasswordRequest.userName = userKey;
        // forgotPasswordRequest.osType = osType;
        // return this.http.post( '/user/otp_signin', forgotPasswordRequest);
        return this.http.post( Constants.baseUrl() +'/user/otp_signin',{userName:userKey,osType:osType});
    }
    profilePurchace(userValue){
        return this.http.post( Constants.baseUrl() +'/user/choice_page_1',userValue);
    }

    purchace(userValue){
        return this.http.post( Constants.baseUrl() +'/user/choice_page_2',userValue);
    }

    profileCallBack(userValue){
        return this.http.post( Constants.baseUrl() +'/user/choice_page_3',userValue);
    }

} 