import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { App } from 'src/app/app.common';
import { Constants } from 'src/app/app.constants';


@Injectable({
    providedIn:'root'
})
export class CreditSerivces{

    constructor(private http: HttpClient){

    }

    creditAmountCalculation(calculationData){
        
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let requestOptions = new RequestOptions({headers : headers});
        return this.http.post(Constants.baseUrl()+'/credit/orders', calculationData)
    }

    creditAmountCalculationEdit(calculationData){
        
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let requestOptions = new RequestOptions({headers : headers});
        return this.http.put(Constants.baseUrl()+'/credit/orders/tokenNumber', calculationData)
    }

    addPaymentBillingAddress(data){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let requestOptions = new RequestOptions({headers : headers});
        return this.http.put(Constants.baseUrl()+'/credit/orders/billingAddress', data)
    }

    getPaymentDatas(data){
        
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let requestOptions = new RequestOptions({headers : headers});
        return this.http.post(Constants.baseUrl()+'/credit/orders/payment', data)
    }

    getUserBasedBillingDetails(data){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let requestOptions = new RequestOptions({headers : headers});
        return this.http.post(Constants.baseUrl()+ '/credit/userbillingaddress/get', data)
    }

    getSearchToken(data){
        
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let requestOptions = new RequestOptions({headers : headers});
        return this.http.get(Constants.baseUrl()+'/credit/search/token/'+ data.type + '/'+ data.companyId)
    }

    assigneToken(data){
        
        // let headers = new Headers();
        // headers.append('authorization',App.authToken);
        // let requestOptions = new RequestOptions({headers : headers});
        return this.http.post(Constants.baseUrl()+'/credit/search/token/assigne', data)
    }

    getPaymentHistory(data){
        // let header = new Headers();
        // header.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: header});
        return this.http.post(Constants.baseUrl()+'/credit/paymenthistory',data)
    }
    getDownloadinvoice(data){
        // let header = new Headers();
        // header.set('Accept','application/pdf')
        // header.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: header,responseType:ResponseContentType.Blob});
        return this.http.post(Constants.baseUrl()+'/credit/invoice/download',data)
    }

    userActivateFreeToken(data){
        // let header = new Headers();
        // header.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: header});
        return this.http.post(Constants.baseUrl()+'/credit/freetoken/activate',data)
    }
  
}