import { Component, OnInit, ViewContainerRef } from '@angular/core';
import {MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
// import {NotIntrestedPopupComponent} from "../not-intrested-popup/not-intrested-popup.component";
// import {ReportSpamPopupComponent} from "../report-spam-popup/report-spam-popup.component";
// import { Transition, StateService } from "ui-router-ng2"
import {ConfirmDialogService} from "src/app/data/service/confirm-dialog.service";
import {CredaitInboxSerivces} from "src/app/data/service/credait-inbox-service"
import {MESSAGES,snakBarTimeOut} from "src/app/app.constants";
import {MatSnackBar} from '@angular/material/snack-bar';
import {inboxDetail, Notification} from 'src/app/data/service/DTOs/credait-inbox'
import {Chat,Message,sendChat,RootObjectChat} from "src/app/data/service/DTOs/inbox-chat";
import {Utils} from "src/app/utils/Utils";
import * as moment from 'moment';
import {App} from "src/app/app.common";
import{ UserProfile} from 'src/app/data/service/DTOs/profile'
import {ErrorshowService} from "src/app/data/service/error_show.service";
var humanizeDuration = require('humanize-duration');

@Component({
  selector: 'app-inbox-detail',
  templateUrl: './inbox-detail.component.html',
  //styleUrls: ['./inbox-detail.component.scss','../../../assets/bootstrap/bootstrap.css', '../../../assets/base/wave3.scss']
  styleUrls: ['./inbox-detail.component.scss']
})
export class InboxDetailComponent implements OnInit {
  isBusy : boolean = false;
  isProfileDetails : boolean = false;
  //state: StateService;
  threadDetail;
  userProfile : UserProfile;
  ownerId : string;
  chatList: Array<any> = [];
  chatMessage: string;
  selectedCandidate : string;
  mail: any;
  indexVal;
  isDiffTime:boolean=false;
  isNotShared:boolean=false;

    constructor(public dialog: MatDialog,
              public dialogRef : MatDialogRef<any>,
              //private trans: Transition,
              private dialogsService: ConfirmDialogService,
              public vcr: ViewContainerRef,
              private credaitInboxServices : CredaitInboxSerivces,
              private snackBar:MatSnackBar,
              public ErrorshowService:ErrorshowService
              ) {
                //this.state = this.trans.router.stateService;
                if(!App.inboxDetails){
                    window.history.back();
                }
                this.threadDetail=JSON.parse(App.inboxDetails);
                this.ownerId = this.threadDetail.threadValue.values[0].ownerId;
                if(this.threadDetail.isOwner){
                    this.candidateSelected(this.threadDetail.threadValue.values[0]);
                }else{
                    this.mail = this.threadDetail.threadValue.values[0];
                    this.getChat(this.threadDetail.threadValue.values[0].fromUser.id);
                }
      }
  ngOnInit() {
  }

  notIntersted() {
    const config = new MatDialogConfig();
    config.viewContainerRef = this.vcr;
     // this.dialogRef = this.dialog.open(NotIntrestedPopupComponent, config);
      this.dialogRef.componentInstance.mailId = this.mail.id;
    //   let userId = this.ownerId;
      this.dialogRef.componentInstance.userId = this.ownerId;
        this.dialogRef.afterClosed().subscribe(
        result=>{
          if(result){
              this.mail.inviteStatus = 'NOT_INTERESTED';
          }
          this.dialogRef = null;
        }
    )
  }


  reportSpamPopup() {
    const config = new MatDialogConfig();
    config.viewContainerRef = this.vcr;
    //this.dialogRef = this.dialog.open(ReportSpamPopupComponent, config);
    this.dialogRef.componentInstance.mailId = this.mail.id;
    // let userId = detail.toUser[0];
    // this.dialogRef.componentInstance.userId = userId.id;
    this.dialogRef.componentInstance.userId = this.ownerId;
    this.dialogRef.afterClosed().subscribe(
        result => {
          if(result){
              //cmd by dharvesh
              this.mail.inviteStatus = "SPAM";
          }
            this.dialogRef = null;
        }
    )
  }


  blockCompany() {
    this.dialogsService
        .confirm('Block Request', 'Do you want to block this Request', this.vcr)
        .subscribe(res => {
          if(res){
            this.isBusy=true;
            // let userID = detail.toUser[0];
            let blockStatus = true;
            // this.credaitInboxServices.blockRequest(userID.id,detail.from.id,blockStatus).subscribe(
            this.credaitInboxServices.blockRequest(this.ownerId, this.mail.fromUser.id, blockStatus).subscribe(
                resp=> {
                    // this.snackBar.open( "This Company Has been blocked :_(", null, {duration: snakBarTimeOut});
                    this.snackBar.open(MESSAGES.msg.ERR43, null, {duration: snakBarTimeOut});
                    this.mail.inviteStatus = 'BLOCKED';
                    this.isBusy=false;
                },
                error => {
                  this.isBusy = false;
                    this.ErrorshowService.Showerror(error.status);
                }
            )
          }
          else {
          }
        })
  }

  changeMind(){
    this.isBusy=true;
    this.credaitInboxServices.changeMind(this.mail.id, this.ownerId).subscribe(
        resp => {
        //   this.afterChangeMind=false;
          this.mail.inviteStatus = 'NOT_RESPONDED';
          this.isBusy = false;
        },
        error => {
          this.isBusy = false;
            this.ErrorshowService.Showerror(error.status);
        }
    )
  }
  shareContactDetail(){
    this.isBusy=true;
    // let user = detail.toUser[0];
    // let company = detail.fromUser[0];
    this.credaitInboxServices.shareContactDetail(this.mail.id).subscribe(
        resp => {
        //   this.isShareContactDetail=false;
          this.mail.inviteStatus = 'SHARED';
        //   this.snackBar.open("Your Details Shared", null, {duration: snakBarTimeOut});
          this.snackBar.open(MESSAGES.msg.ERR34, null, {duration: snakBarTimeOut});
          this.isBusy = false;
        },
        error => {
          this.isBusy = false;
            this.ErrorshowService.Showerror(error.status);
        }
    )
  }

  candidateSelected(mail){
      var userId = mail.fromUser.id;
      this.selectedCandidate = userId;
      this.indexVal = mail.fromUser.id;
      // console.log("user id",this.indexVal);
      // check whether he/she shared the contacts or not.
      if(mail.inviteStatus == 'SHARED'){
        this.getProfile(userId);
        // this.isNotShared=false;
      }else {
          this.userProfile = null;
        //   this.isNotShared=true;
      }
      //Else he/she was raised a question.
      this.getChat(userId);
      //this.isResponseChat=true;
  }

  getProfile(userId){
        this.isProfileDetails=true;
        this.credaitInboxServices.getProfile(userId,this.ownerId, this.threadDetail.id).subscribe(
            resp => {
                //this.userProfile=resp.user;
                this.isProfileDetails = false;
            },
            error => {
                this.isProfileDetails = false;
                this.ErrorshowService.Showerror(error.status);
            }
        )
    }

    getRoundNumber(num){
        return Math.round(num);
    }

  getChat(userId){
        // if(this.jobDetail){
            // this.chatMessage=[];
            // this.isBusy=true;
            // if(!this.getChatUserId){
            //     if(this.threadDetail.isJobRequested == true){
            //         this.getChatUserId = this.userProfile;
            //     }if(this.threadDetail.isJobRequested == false){
            //         this.getChatUserId = this.threadDetail.toUser[0]
            //     }
            // }else {
            //     return this.getChatUserId;
            // }

            this.isBusy = true;
            this.credaitInboxServices.getChat(this.threadDetail.id, this.ownerId, userId ).subscribe(
                resp => {
                    // this.getChatDetails = resp;
                    // this.getChatMessage = this.getChatDetails.chat;
                    // this.chatMessage = this.getChatMessage.messages;

                    //this.chatList = resp.chatList;
                    this.isBusy = false;
                },
                error => {
                    this.isBusy = false;
                    this.ErrorshowService.Showerror(error.status);
                }
            )
        // }

    }
    getEndDate(dob){
        var expDate:any = moment(dob);
        var currDate:any = moment();
        //var refDate = expDate.diff(currDate);
        var refDate = moment.duration(currDate.diff(expDate));
        // var refDate = moment(moment(dob).format()).startOf('hours').fromNow();
        var rafDateSec = refDate.asMilliseconds();
        // console.log(rafDateSec);
        if(moment(expDate).isSame(moment().add(1,'day'), 'day')){
            var d = new Date();
            var hours = 24-d.getHours();
            return hours + 'hours';
        }else {
            // if(expDate > currDate){
            //     var refDate = moment.duration(expDate.diff(currDate));
            //     var rafDateSec = refDate.asMilliseconds();
            //     if(rafDateSec <= 86400000){
            //         return humanizeDuration(rafDateSec,{ units: ['h'] , round : true});
            //     }else {
            //         return humanizeDuration(rafDateSec,{ units: ['d'] , round : true});
            //     }
            // }else{
            //     return '--';
            // }
            var refDate = moment.duration(expDate.diff(currDate));
            var rafDateSec = refDate.asMilliseconds();
            if(rafDateSec > 86400000){
                this.isDiffTime=true
            }else {
                this.isDiffTime=false;
            }
            return humanizeDuration(rafDateSec,{ units: ['d', 'h'] , round : true});
        }
        // return humanizeDuration(rafDateSec,{ units: ['d', 'h'] , round : true});
    }
  sendNewChat(event) {
        if(/\S/.test(this.chatMessage)) {
            let request: any = {};
            request.fromUserId = this.ownerId;
            if(this.selectedCandidate){ // from recruiter
                request.toUserId = this.selectedCandidate;
            }else{ // From candidate
                request.toUserId = this.threadDetail.threadValue.values[0].fromUser.id;
            }
            request.searchId = this.threadDetail.id; //Thread id is nothing but search id.
            request.msg = this.chatMessage;

            this.isBusy=true;
            this.credaitInboxServices.sendChat(request).subscribe(
                resp => {
                   // this.chatList.push(resp.chat);
                    this.chatMessage = '';
                    this.isBusy = false;
                },
                error => {
                    this.isBusy = false;
                    this.ErrorshowService.Showerror(error.status);
                }
            )
        }
      }

}
