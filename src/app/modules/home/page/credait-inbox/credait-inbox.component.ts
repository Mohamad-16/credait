import {Component, OnInit, ViewContainerRef, Input} from '@angular/core';
//import { Transition, StateService } from "ui-router-ng2"
import {ConfirmDialogService} from "src/app/data/service/confirm-dialog.service";
import {CredaitInboxSerivces} from "src/app/data/service/credait-inbox-service"
import {MESSAGES,snakBarTimeOut} from "src/app/app.constants";
import {MatSnackBar} from '@angular/material/snack-bar';
import {CredaitInboxParam, CredaitInboxList, JobList} from 'src/app/data/service/DTOs/credait-inbox'
import {Utils} from "src/app/utils/Utils";
import * as moment from 'moment';
import {App} from "src/app/app.common";
import {AssociateServices} from "src/app/data/service/associate.services";
import {Associate} from "src/app/data/service/DTOs/associate";
import {Company} from "src/app/data/service/DTOs/company";
import {CompanyServices} from "src/app/data/service/company.services";
import {ErrorshowService} from "src/app/data/service/error_show.service";
import {observableServices} from "src/app/data/service/observables.services";
import { ActivatedRoute, Router } from '@angular/router';
var humanizeDuration = require('humanize-duration');

@Component({
  selector: 'app-credait-inbox',
  templateUrl: './credait-inbox.component.html',
  // styleUrls: ['./credait-inbox.component.scss','../../../assets/bootstrap/bootstrap.css', '../../../assets/base/wave3.scss']
  styleUrls: ['./credait-inbox.component.scss']
})
export class CredaitInboxComponent implements OnInit {
  public CurrId:boolean = true;
  //state: StateService;
  paramObj:any;
  paramId:any;
  isShowList:boolean=false;
  isBusy : boolean = false;
  inboxParam = new CredaitInboxParam();
  public index : number =0;
  public limit : number =10;
  selectedAssociateName : string;
  selectedCompany: Company;
  selectedCompanyName:string;
  isUpdating : boolean;

  rawInboxResponse : any;
  rawThreadList : Array <any>=[];

  associateList: Array<Associate> = [];
  associatesNames: Array<string>;
  companyList: Array<Company>;
  rawCompanyList: Array<Company>;
  isAssociateSelected:boolean=false;
  isCompanySelected:boolean=false;
  isShowProfile:boolean=false;
  isDiffTime:boolean=false;
  readCount:number=0;

  rawFilter= {
    "type": "",
    "key": "",
    "range": {
      "from": "",
      "to": ""
    },
    "value": [
      {
      }
    ]
  };
  @Input() categoryId;


  constructor(
    //private trans: Transition,private
    private router:Router,
              private acRoute:ActivatedRoute,
              private dialogsService: ConfirmDialogService,
              public vcr: ViewContainerRef,
              private credaitInboxServices : CredaitInboxSerivces,
              private snackBar:MatSnackBar,
              private observableService : observableServices,
              private associateService: AssociateServices,
              public errorshowService:ErrorshowService,
              private companyService: CompanyServices) {
                //this.state = this.trans.router.stateService;
               // this.paramObj = trans.params();
                //this.paramId = this.paramObj.categoryId;

                this.paramId=this.acRoute.snapshot.params.categoryId;
                //this.paramId='profile';
                if(this.paramId == "associate"){
                  this.isShowList = true;
                  this.getAssociateList();
                }
                if(this.paramId == "company"){
                  this.isShowList = true;
                  this.getCompanyList();
                }
                if(this.paramId == "associate" && App.currentAssociateId){
                  this.isAssociateSelected=false;
                }else {
                  this.isAssociateSelected=true;
                }
                if(this.paramId == "company" && App.currentCompanyId){
                  this.isCompanySelected=false;
                }else {
                  this.isCompanySelected=true;
                }
                if(this.paramId == 'profile' && App.userId){
                  this.isShowProfile=true;
                }else {
                  this.isShowProfile=false;
                }
                this.inboxList(true);
                // console.log("humaniz duration",humanizeDuration(12000));

  }

  ngOnInit() {
  }


  inboxList(isShow){
    if(isShow){
        this.isBusy=true;
    }else {
        this.isBusy=false;
    }
    this.inboxParam.index=this.index;
    this.inboxParam.limit=this.limit;
    if(this.paramId == 'profile' && App.userId){
        this.inboxParam.userId=App.userId;
    }
    else if(App.currentAssociateId && this.paramId == 'associate'){
        this.inboxParam.userId=App.currentAssociateId;
    }
    else if(App.currentCompanyId && this.paramId == 'company'){
        this.inboxParam.userId=App.currentCompanyId;
    }else {
      return;
    }
    Utils.cleanObject(this.inboxParam);
    this.credaitInboxServices.inboxThread(this.inboxParam).subscribe(
        resp => {
          this.rawInboxResponse = resp;
          var jobListArr=this.rawThreadList.concat(this.rawInboxResponse.threadList);
          this.rawThreadList=jobListArr;
          // this.rawThreadList.forEach(item =>{
          //     // console.log("read",item.read);
          //     if(item.read == false){
          //         this.readCount++;
          //     }
          // });
          // App.inboxCount=JSON.stringify(this.readCount);

            // console.log("count",this.readCount);
            this.isUpdating = false;
            this.isBusy = false;
        },
        error => {
          this.isBusy = false;
          this.errorshowService.Showerror(error.status);
        }
    )
  }

  //Default Unread Count Call
    // unreadCount(userId){
    //     this.credaitInboxServices.credaitCount(userId).subscribe(
    //         resp => {
    //             if(resp.inbox){
    //                 console.log("thred selected",resp.inbox.unreadCount);
    //                 //observable
    //                 this.observableService.setCount(resp.inbox.unreadCount)

    //             }
    //         },
    //         error => {

    //         } );
    // }

  threadSelected(thread) {
    console.log(`inside thread selected ${JSON.stringify(thread)}`)
    let userId = thread.threadValue.values[0].ownerId;
    if(!thread.read){
      if(App.inboxCount != '0'){
        try{
          let count : number;
          count = (parseInt(App.inboxCount) - 1 );
          App.inboxCount = count+'';
          //App.onInboxCountUpdate(count);
        }
        catch(e){

        }
      }
        this.makeUnreadThread(thread.id, userId );
        // this.credaitInboxServices.credaitCount(userId).subscribe(
        //   resp => {
        //       if(resp.inbox){
        //           console.log("thred selected",resp.inbox.unreadCount);
        //           //observable
        //           this.observableService.setCount(resp.inbox.unreadCount)

        //       }
        //   },
        //   error => {

        //   } );
    }
    App.inboxDetails = JSON.stringify(thread);
    // this.state.go('app.CredaitHome.CredaitInboxDetail');
    this.router.navigate(['/home/inbox-detail'])
  }
  makeUnreadThread(threadId, userId){
    this.credaitInboxServices.inboxRead(threadId,userId).subscribe(
        resp => {
          //Todo update the unread count here
        },
        error => {
          this.isBusy = false;
          this.errorshowService.Showerror(error.status);
        }
    )
  }

  getAssociateList(){
    this.associateService.getAssociateList().subscribe(
        resp => {
          //this.associateList = resp.data;
          this.associatesNames = this.getAssociatesNames();
          this.setAssociateProfileIfSelected();
          this.isBusy=false;
        },
        error => {
          this.isBusy=false;
          this.errorshowService.Showerror(error.status);
        }
    );
  }


  setAssociateProfileIfSelected(){

    if(App.currentAssociateId){
      this.associateSelected(App.currentAssociateId);
    }else {
      //Empty
    }
  }

  getAssociatesNames():any{
    return this.associateList.map( ass => ass.name.firstName + ' '+ ass.name.lastName);
  }

  getFullName(ass : Associate): string{
    if(ass && ass.name){
      return ass.name.firstName +' '+ ass.name.lastName;
    }else{
      return;
    }
  }


  associateSelected(id: string): void{
    let selectedUser: Associate;
    if(id){
      selectedUser = this.associateList.find(ass => ass.id == id);
    }else{
      selectedUser = this.associateList.find(ass => this.getFullName(ass) == this.selectedAssociateName);
      if(selectedUser){
        this.isAssociateSelected=false;
      }
    }
    if(!selectedUser){
      return ;
    }
    App.currentAssociateId = selectedUser.id;
    this.selectedAssociateName = this.getFullName(selectedUser);
    this.rawThreadList=[];
    this.inboxList(true);
      this.credaitInboxServices.credaitCount(App.currentAssociateId).subscribe(
          resp => {
              // if(resp.inbox){
              //     console.log("Ass  count",resp.inbox.unreadCount)
              //     //observable
              //     // this.observableService.setCount(resp.inbox.unreadCount)
              //     App.inboxCount = resp.inbox.unreadCount || 0;
              // }
          },
          error => {

          } );
  }


  getCompanyList(){
    this.isBusy = true;
    this.companyService.listCompany().subscribe(
        resp => {
          this.rawCompanyList = resp.companyList;
          this.companyList = JSON.parse(JSON.stringify(this.rawCompanyList));
          this.setCompanyProfileIfSet();
          this.isBusy = false;
        },
        error => {
          this.isBusy = false;
          this.errorshowService.Showerror(error.status);
          // if(error.status && error.status == 401){
          //   localStorage.clear();
          //   this.state.go('login.Home');
          //   this.snackBar.open(MESSAGES.msg.ERR19, null,  { duration: snakBarTimeOut });
          // }else{
          //   this.snackBar.open(MESSAGES.msg.ERR14, null,  { duration: snakBarTimeOut });
          // }
        }
    )
  }

  setCompanyProfileIfSet(){
    if(App.currentCompanyId){
        this.onCompanySelected(App.currentCompanyId);
    }else {
      //Empty
    }
  }


  onCompanySelected(id: string){
      if(id){
          this.selectedCompany = this.companyList.find(item => item.id == id);
      }else {
          this.selectedCompany = this.companyList.find(item => item.companyName == this.selectedCompanyName)
      }
        if(this.selectedCompany){
          App.currentCompanyId = this.selectedCompany.id;
          this.isCompanySelected = false;
          this.selectedCompanyName=this.selectedCompany.companyName;
          this.rawThreadList=[];
          this.inboxList(true);
            this.credaitInboxServices.credaitCount(App.currentCompanyId).subscribe(
                resp => {
                    // if(resp.inbox){
                    //     //observable
                    //     // this.observableService.setCount(resp.inbox.unreadCount)
                    //     App.inboxCount = resp.inbox.unreadCount || '0';
                    // }
                },
                error => {
                  App.inboxCount = '0';
                } );
        }
  }

  onLoadMoreInboxList(){
    this.index += this.limit;
    if( this.rawInboxResponse.total > this.index && !this.isUpdating){
        this.isUpdating = true;
      this.inboxList(false);
    }
  }

  getDateFormat(dob){
    return moment(dob).format('DD MM YYYY');
  }

  getDate(dob){
    let fullDate = moment(dob).format('llll');
    return moment(dob).format('DD MMM YYYY')
  }

  isEndedToday(date :string){
    //2017-06-09T23:59:59.999Z
    if(!date)
      return false;
    var expUtcStr = date.replace('999Z','000Z');
    var expDate:any = moment(expUtcStr);
    var currDatestr = moment().format('YYYY-MM-DDTHH:mm:ss.SSSZ');
    var currUtcStr = currDatestr.substring(0,currDatestr.lastIndexOf('.'))+'.000Z';
    var currDate:any = moment(currUtcStr);

    var refDate = moment.duration(expDate.diff(currDate));
    var rafDateSec = refDate.asMilliseconds();

    if(expDate != currDate && rafDateSec > 86400000){
        return true;
    }else {
        return false;
    }
  }

  getEndDate(dob){
    var expDate:any = moment(dob);
    var currDate:any = moment();
    // var refDate = moment.duration(currDate.diff(expDate));
    // var rafDateSec = refDate.asMilliseconds();
    // return humanizeDuration(rafDateSec,{ units: ['d', 'h'] , round : true});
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
  }


  delInbox(index,thread){
      this.dialogsService
          .confirm('Confirm Dialog', 'Are you sure you want to Delete this Mail?', this.vcr)
          .subscribe(res => {
            if(res){
              this.isBusy = true;
              this.credaitInboxServices.deleteCredaitInbox(thread.id, this.inboxParam.userId).subscribe(
                  resp =>{
                    this.rawThreadList.splice(index,1);
                    this.isBusy=false;
                  },
                  error =>{
                    this.isBusy = false;
                    this.errorshowService.Showerror(error.status);
                    // if(error.status && error.status == 401){
                    //   localStorage.clear();
                    //   this.state.go('login.Home');
                    // }else{
                    //   this.snackBar.open(MESSAGES.msg.ERR15, null, {duration: snakBarTimeOut});
                    // }
                  }
              )
            }
          });
}

  preventFunc(event){
    event.stopPropagation();
  }
}
