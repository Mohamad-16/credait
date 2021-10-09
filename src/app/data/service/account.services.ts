import { Injectable } from '@angular/core'
import { SearchRequest, SearchResponse } from './DTOs/account'
import { HttpClient } from '@angular/common/http';
import { Constants } from '../../app.constants';



@Injectable({
    providedIn:'root'
})
export class AccountServices {

    constructor(private http: HttpClient){
    }

    searchRequest : SearchRequest;
    search(keyword: string, type: string , index: number, limit:number): any
    {
        this.searchRequest = new SearchRequest();
        this.searchRequest.index = index;
        this.searchRequest.limit = limit;
        this.searchRequest.text = keyword;
        this.searchRequest.type = type;
        return this.http.post(Constants.baseUrl()+'/account/credentials/search', this.searchRequest)
    }

    listCredentials(type : string): any
    {
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let requestOptions = new RequestOptions({headers : headers});
        return this.http.post(Constants.baseUrl()+'/account/credentials/list', { type : type })
    }

    getCityList(){
        return this.http.get('/assets/json/cityList.json')
    }
    
    
    addCredentials( name : string ,type : string,userID): any
    {
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let requestOptions = new RequestOptions({headers : headers});

        return this.http.post(Constants.baseUrl()+'/account/credentials/add', { type : type, name: name,userId:userID })
    }

    //search Country

    getPlace(url){
        return this.http.get(Constants.baseUrl()+url);
    }
}

// userId:userID