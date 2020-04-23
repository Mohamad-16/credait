
import { Injectable } from '@angular/core'

import { Company } from './DTOs/company'
import { Recruiter } from './DTOs/recruiter'
import { HttpClient } from '@angular/common/http';
import { Constants } from '../../app.constants';
import { environment } from 'src/environments/environment';
import { App } from 'src/app/app.common';


@Injectable({
    providedIn:'root'
})
export class CompanyServices{

    constructor(private http: HttpClient){

    }

    registerCompany (company : Company): any{
        // let header = new Headers();
        // header.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: header});
        return this.http.post(Constants.baseUrl()+'/company/register', company)
    }

    verifyCompanyOtp (otp : string, mbNO: string, cCode: string, cntNo: string, verifyType: string): any{
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: headers});
        let reqObj: any = {};
        reqObj.code = otp;
        reqObj.osType = environment.osType;
        reqObj.mbNo = mbNO;
        reqObj.verifyType = verifyType;
        reqObj.cCode = cCode;
        reqObj.cntNo = cntNo;
        return this.http.post(Constants.baseUrl()+'/company/otp_verify', reqObj)
    }

    listCompany (): any{
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: headers});
        return this.http.post(Constants.baseUrl()+'/company/list', { osType: environment.osType })
    }

    editCompany ( company : Company): any{
        // let header = new Headers();
        // header.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: header});
        return this.http.put(Constants.baseUrl()+'/company/edit/'+company.id, company)
    }

    viewCompany(companyId: string){
        // let header = new Headers();
        // header.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: header});
        return this.http.get(Constants.baseUrl()+'/company/view/'+companyId)
    }

    deleteCompany(companyId:string){
        // let header = new Headers();
        // header.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: header});
        //TODO change the API path for delete
        return this.http.delete(Constants.baseUrl()+'/company/delete/'+companyId)
    }
    
    addRecruiter ( companyId: string, recruiter : Recruiter): any{
        // let header = new Headers();
        // header.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: header});
        return this.http.put(Constants.baseUrl()+'/company/recruiter/add/'+companyId, recruiter)
    }

    editRecruiter ( recruiterId: string, recruiter : Recruiter): any{
        // let header = new Headers();
        // header.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: header});
        return this.http.put(Constants.baseUrl()+'/company/recruiter/edit/'+recruiterId, recruiter)
    }

    activeRecruiter ( recruiterId: string, recruiter): any{
        // let header = new Headers();
        // header.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: header});
        return this.http.put(Constants.baseUrl()+'/company/recruiter/activate/'+recruiterId, recruiter)
    }

    deleteRecruiter ( recruiterId: string): any{
        // let header = new Headers();
        // header.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: header});
        return this.http.delete(Constants.baseUrl()+'/company/recruiter/delete/'+recruiterId)

    }

    listRecruiter ( companyId: string ): any{
        // let headers = new Headers();
        
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: headers});
        return this.http.post(Constants.baseUrl()+'/company/recruiter/list', { companyId: companyId, osType: environment.osType})
    }

    listAssociateAndCompany(): any{
        let headers = new Headers();
        if(App.authToken == " "|| App.authToken== null|| App.authToken.length == 0 || App.authToken == undefined){
            console.log("in to if")
            console.log("localStorage.getItem(Constants.AUTH_KEY)",localStorage.getItem(Constants.AUTH_KEY))
            let auth =localStorage.getItem(Constants.AUTH_KEY)
            headers.append('authorization',auth)
        }
        else{
            console.log("in to else")
            headers.append('authorization', App.authToken);
        }
        // let options = new RequestOptions({headers: headers});
        return this.http.post(Constants.baseUrl()+'/company/associate_company_list',{})
    }

    changeMobileNumber(companyId: string, mbNo:string):any{
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: headers});
        return this.http.post(Constants.baseUrl()+'/company/change_mbl_no',{companyId: companyId, osType: environment.osType, mbNo: mbNo })
    }
}