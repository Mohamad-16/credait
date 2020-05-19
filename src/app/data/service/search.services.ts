
//import { Http, Response, Headers, RequestOptions } from '@angular/http'
import { Injectable } from '@angular/core'
//import { Observable } from 'rxjs/Rx'
import { HttpClient } from '@angular/common/http';
import { App } from 'src/app/app.common'
import { Constants } from 'src/app/app.constants'
import {SearchRequest} from './DTOs/search'
import { environment } from 'src/environments/environment'

//import { environment } from '../../environments/environment'

@Injectable({
  providedIn:'root'
})
export class SearchServices{
    constructor(private http: HttpClient){

    }
    saveSearch(searchRequest: SearchRequest){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        // return this.http.post(Constants.baseUrl()+ '/search/save', searchRequest, options).map((res: Response) => res.json());
        return this.http.post(Constants.baseUrl()+'/search/save', searchRequest)


    }
    saveSearchEdit(searchRequestEdit : SearchRequest,searchId){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        // return this.http.put(Constants.baseUrl()+ '/search/edit/'+searchId, searchRequestEdit, options).map((res: Response) => res.json());
        return this.http.put(Constants.baseUrl()+'/search/edit/'+searchId, searchRequestEdit)
    }
    showResults(searchRequest: any){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // searchRequest.osType = environment.osType;
        // let options = new RequestOptions({headers : headers});
        // return this.http.post(Constants.baseUrl()+ '/search/result', searchRequest, options).map((res: Response) => res.json());
        return this.http.post(Constants.baseUrl()+'/search/result', searchRequest)

    }

    deleteResultList(searchId:string, userId:string) {
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: headers});
        // return this.http.post(Constants.baseUrl() + '/search/result/delete', {
        //     searchId: searchId,
        //     userId: userId
        // }, options).map((res: Response) => res.json());
        return this.http.post(Constants.baseUrl()+'/search/result/delete', {
                searchId: searchId,
                userId: userId
            })

    }

    RequestContactDetail(requestContact : any,selectedUserId : string){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        // requestContact.osType = environment.osType;
        // return this.http.put(Constants.baseUrl()+'/credaits/request/send/'+selectedUserId,requestContact,options).map((res : Response) => res.json());
        return this.http.put(Constants.baseUrl()+'/credaits/request/send/'+selectedUserId, requestContact)

    }

    searchList(searchListParams){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        // searchListParams.osType = environment.osType;
        // return this.http.post(Constants.baseUrl()+'/search/list',searchListParams,options).map((res : Response) => res.json());
        return this.http.post(Constants.baseUrl()+'/search/list', searchListParams)

    }

    searchActiveList(activeSearchParam){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        // activeSearchParam.osType = environment.osType;
        // return this.http.post(Constants.baseUrl()+'/search/active/get',activeSearchParam,options).map((res : Response) => res.json());
        return this.http.post(Constants.baseUrl()+'/search/active/get', activeSearchParam)

    }

    searchActiveDelete(searchListId){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        // return this.http.post(Constants.baseUrl()+ '/search/delete',{searchId : searchListId},options).map((res : Response) => res.json());
        return this.http.post(Constants.baseUrl()+'/search/delete', {searchId : searchListId})

    }

    searchGetList(searchListId){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        // return this.http.get(Constants.baseUrl()+ '/search/get/'+searchListId,options).map((res : Response) => res.json());
        return this.http.get(Constants.baseUrl()+'/search/get/'+searchListId)

    }

}
