import { Component, OnInit } from '@angular/core';
import {Message, RootObjectChat, Chat, sendChat} from "src/app/data/service/DTOs/inbox-chat";
import {Utils} from "src/app/utils/Utils";
import {snakBarTimeOut, MESSAGES} from "src/app/app.constants";
import {CredaitInboxSerivces} from "src/app/data/service/credait-inbox-service";
//import { Transition, StateService } from "ui-router-ng2"
import {App} from "src/app/app.common";
import {MatSnackBar} from "@angular/material/snack-bar";
import {ErrorshowService} from "src/app/data/service/error_show.service";

@Component({
  selector: 'app-view-conversation-popup',
  templateUrl: './view-conversation-popup.component.html',
  styleUrls: ['./view-conversation-popup.component.scss']
})
export class ViewConversationPopupComponent implements OnInit {
  isBusy : boolean = false;
  //state: StateService;
  public userId;
  // value : Array<any>= [];

  chatList: Array<any> = [];
  message: any;

  ownerId: string;


  constructor(private credaitInboxServices : CredaitInboxSerivces,
              private snackBar:MatSnackBar,
              public errorshowService:ErrorshowService,
  ) {
    //this.getChat();
    this.ownerId = JSON.parse(App.searchResultData).searchForId;
  }

  ngOnInit() {
  }

  getChat(){
    this.isBusy = true;
    this.credaitInboxServices.getChat(App.searchId, this.ownerId, this.userId ).subscribe(
        (resp:any) => {
            this.chatList = resp.chatList;
            this.isBusy = false;
        },
        error => {
          this.isBusy = false;
          this.errorshowService.Showerror(error.status );
        }
    )
  }
  
  sendNewChat() {
    if(this.message) {
            var request;
            request.fromUserId = this.ownerId;
            request.toUserId = this.userId;
            request.searchId = App.searchId; //Thread id is nothing but search id.
            request.msg = this.message;

            this.isBusy=true;
            this.credaitInboxServices.sendChat(request).subscribe(
                (resp:any) => {
                    this.chatList.push(resp.chat);
                    // this.value.push(this.message.message);
                    // this.message.message='';
                    // this.snackBar.open("Your Question Send..!", null, {duration: snakBarTimeOut});
                    this.isBusy = false;
                },
                error => {
                    this.isBusy = false;
                    this.errorshowService.Showerror(error.status );
                    // if(error.status && error.status == 401){
                    //     localStorage.clear();
                    //     this.state.go('login.Home');
                    // }else{
                    //     this.snackBar.open(MESSAGES.msg.ERR15, null, {duration: snakBarTimeOut});
                    // }
                }
            )
        }
  }

}
