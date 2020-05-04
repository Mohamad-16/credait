

// Import RxJs required methods
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { App } from 'src/app/app.common';
import { environment } from 'src/environments/environment';
import { Constants } from 'src/app/app.constants';
import { Associate, DetachRequest } from './DTOs/associate';

@Injectable({
    providedIn:'root'
})
export class AssociateServices {

    constructor(private http:HttpClient){
    }
    public associateVerifyOtp(mobNo: string, otp: string, cCode:string, cntNo: string, verifyType: string){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let requestOptions = new RequestOptions({headers : headers});
        let req : any = { mbNo: mobNo, osType: environment.osType , code: otp, verifyType: verifyType};
        //this.verifyOtpRequest.osType = environment.osType;
        // req.verifyType = verifyType;
        if(cCode)
            req.cCode = cCode;
        if(cntNo)
            req.cntNo = cntNo;
        return this.http.post(Constants.baseUrl()+'/user/associate_verify_otp',req)
    }

    public getAssociateList(){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let requestOptions = new RequestOptions({headers : headers});
        return this.http.post(Constants.baseUrl()+'/account/associate/list', {})
    }

    public addAssociate (associate : Associate): any{
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let requestOptions = new RequestOptions({headers : headers});
        return this.http.post(Constants.baseUrl()+'/account/associate/add', associate)
    }

    public detachAssociate (associateId:string, detachRequest: DetachRequest ){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);         
        // let requestOptions = new RequestOptions({headers : headers});
        return this.http.put(Constants.baseUrl()+'/account/associate/detach/'+associateId, detachRequest)
    }

    public deleteAssociate ( associateId:string){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let requestOptions = new RequestOptions({headers : headers});
        return this.http.put(Constants.baseUrl()+'/account/associate/delete/'+associateId,{})
    }

    public updateAssociateProfile(associateProfile: any){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let requestOptions = new RequestOptions({headers : headers});
        associateProfile.osType = environment.osType;
        if(!associateProfile.id){
            associateProfile.id=App.currentAssociateId;
        }
        return this.http.put(Constants.baseUrl()+'/account/associate/edit/'+associateProfile.id, associateProfile)
    }

    public getAssociateProfile(associateId: string){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let requestOptions = new RequestOptions({headers : headers});
        return this.http.post(Constants.baseUrl()+'/account/associate/get',{id: associateId, osType: environment.osType })
    }

    public changeMobileNo(associateId: string, mbNo: string){
        // let headers = new Headers();
        // headers.append('authorization',App.authToken);
        // let requestOptions = new RequestOptions({headers : headers});
        return this.http.post(Constants.baseUrl()+'/account/associate/change_mobile_no',{associateId : associateId,mbNo : mbNo, osType : environment.osType })
    }
    
}