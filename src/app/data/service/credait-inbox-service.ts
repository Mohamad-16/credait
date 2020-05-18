
import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http';
import { App } from 'src/app/app.common';
import { environment } from 'src/environments/environment';
import { Constants } from 'src/app/app.constants';

@Injectable({
    providedIn:'root'
})
export class CredaitInboxSerivces{
    constructor(private http: HttpClient){

    }
    inboxThread(inboxParam : any){
        let headers = new Headers();
        headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        inboxParam.osType = environment.osType;
        return this.http.post(Constants.baseUrl()+ '/credaits/inbox/thread', inboxParam)
    }
    inboxListData(inboxParam : any){
        let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        inboxParam.osType = environment.osType;
        return this.http.post(Constants.baseUrl()+ '/credaits/inbox/list', inboxParam)
    }
    inboxRead(threadId,userId){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        return this.http.post(Constants.baseUrl()+ '/credaits/read',{id :threadId,userId : userId,osType : environment.osType, type:"THREAD"})
    }
    getInboxDetail(searchId){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        return this.http.get(Constants.baseUrl()+ '/credaits/get/'+searchId)
    }
    blockRequest(userId,companyOrUserId,blockStatus){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        return this.http.put(Constants.baseUrl()+ '/company/block/'+companyOrUserId+'/'+userId,{blockStatus : blockStatus})
    }
    changeMind(notifyId,userId){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        return this.http.post(Constants.baseUrl()+ '/company/changemind',{id :notifyId, userId : userId})
    }
    reportSpam(mailId,userId,reason){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        return this.http.post(Constants.baseUrl()+ '/company/report_spam',{id :mailId,userId : userId,status : "SPAM",reason : reason})
    }
    notIntrested(mailId,userId,reason){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        return this.http.post(Constants.baseUrl()+ '/company/report_spam',{id :mailId,userId : userId,status : "NOT_INTERESTED",reason : reason})
    }
    shareContactDetail(mailId){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        return this.http.post(Constants.baseUrl()+ '/account/contact/share',{id: mailId, status :"SHARED" })
    }
    getProfile( id, ownerId, threadId ){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        return this.http.post(Constants.baseUrl()+ '/account/contact/share/get',{userId : id ,ownerId : ownerId, searchId: threadId, osType :environment.osType})
    }
    getChat(searchId, ownerId, userId){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        return this.http.post(Constants.baseUrl()+ '/credaits/chat/get',{searchId : searchId, ownerId: ownerId ,userId :userId, osType : environment.osType })
    }
    sendChat(sendChat){
        // let headers = new Headers();
        // headers.append('authorization', App.authToken);
        // let options = new RequestOptions({headers : headers});
        sendChat.osType = environment.osType;
        return this.http.post(Constants.baseUrl()+ '/credaits/inbox/chat',sendChat)
    }
    deleteCredaitInbox(threadId:string, userId: string){
        // let header = new Headers();
        // header.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: header});
        return this.http.delete(Constants.baseUrl()+'/credaits/inbox/delete/THREAD/'+threadId+'/'+userId)
    }
    credaitCount(userId){
        // let header = new Headers();
        // header.append('authorization', App.authToken);
        // let options = new RequestOptions({headers: header});
        return this.http.post(Constants.baseUrl()+'/credaits/count',{userId : userId,osType : environment.osType})
    }

}