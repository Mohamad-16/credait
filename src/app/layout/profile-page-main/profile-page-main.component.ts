import {Component, OnInit, Input, OnDestroy} from '@angular/core';
declare var jQuery : any;
declare var $ : any;
import {App} from '../../app.common'
import { observableServices } from 'src/app/data/service/observables.services';
import { SharedNavigate } from 'src/app/data/service/sharedNavigate.service';
import { CredaitInboxSerivces } from 'src/app/data/service/credait-inbox-service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-profile-page-main',
  templateUrl: './profile-page-main.component.html',
  styleUrls: ['./profile-page-main.component.scss']
})
export class ProfilePageMainComponent implements OnInit,OnDestroy {
  private countChecker;
  private isClassVisible:boolean;
  newSearch:string='';
  isActive:string;
  meRouteVal:string;
  categoryId:any;
  companyRouteVal:any;
  isShowSideBar:boolean=false;
  catId:string='profile';
  ptrEvent:boolean=true;
  CountId;
  totalCount=0;
  currentStateName;
  @Input()
  inboxCount:string;

  public static context : any;

  private _selectedAssociateId : string;
  @Input()
  public get selectedAssociateId() : string {
    this._selectedAssociateId = App.currentAssociateId;
    this.getCount();
    return App.currentAssociateId;
  }
  public set selectedAssociateId(value:string) {
    this._selectedAssociateId = value;
  }

  private _selectedCompanyId : string;
  @Input()
  public get selectedCompanyId() : string {
    this._selectedCompanyId = App.currentCompanyId;
    this.getCount();
    return this._selectedCompanyId;
  }
  public set selectedCompanyId(value: string)
  {
    this._selectedCompanyId = value;
  }

  windowWidth = window.innerWidth;
  isDynLink:string='home';

  isBrandName:string='My Profile';

  constructor(
              // public transitionService: TransitionService,
              private observableService : observableServices,
              // public uiRouter: UIRouter,
              private router : Router,
              private serv:SharedNavigate,
              private credaitInboxServices : CredaitInboxSerivces) {
                //This will be utilized for setting Inbox count in many scenarios.
            ProfilePageMainComponent.context = this;

            App.isAdmin='';
            App.isHiringManager='';
            App.isRecruiter='';

            ProfilePageMainComponent.inboxServices = credaitInboxServices;
            // this.state = this.trans.router.stateService;
            this.routerDeciderFunction();
            // changed it to watch all the state, as it creates some issue in routing when it watch only tha sub-state of 'app.credaitHome.*'
          // this.uiRouter.transitionService.onSuccess({ to: 'app.*' }, transition => {
          //   let uiroute = transition.router.stateService;
          //   let test = transition;
          //   App.currentState=test.router.globals.current.name;
          // });
          App.searchEditParam='';
          App.onSwitchUser = this.getCount;
          App.onInboxCountUpdate= this.updateInboxCount;

          //get Observable count
           this.observableService.getCount().subscribe(unReadCount => {
          if(unReadCount){
            this.inboxCount = unReadCount;
          }
        });

  }

  routerDeciderFunction(){
    if(App.isProfileSetup == 'false'){
      // this.state.go('app.profileSelection');
      this.router.navigate(['/profile-setup'])
    }else {
      App.notProfileView='';
      if(App.currentState && App.currentState != 'app.CredaitHome.profilePage' && App.currentState != 'app.CredaitHome.associateProfile' && App.currentState != 'app.CredaitHome.CompanyHomeComponent'){
        this.isCheckActive();
      }else if(App.currentState == 'app.CredaitHome.profilePage' || App.currentState == 'app.CredaitHome.associateProfile' || App.currentState == 'app.CredaitHome.CompanyHomeComponent'){
        if(App.currentState == 'app.CredaitHome.profilePage' || App.isActive == 'me'){
          this.onClickMain('me');
        }else if(App.currentState == 'app.CredaitHome.associateProfile' || App.isActive == 'associate'){
          this.onClickMain('associate');
        }else if(App.currentState == 'app.CredaitHome.CompanyHomeComponent' || App.isActive == 'company'){
          this.onClickMain('company');
        }else {
          // console.log("no any state");
        }
      }
      else {
        this.onClickMain('me');
      }
      //setInterval(() => this.inboxCount=App.inboxCount, 1000);
    }
  }

  isCheckActive(){
    if(App.isActive == 'me'){
      this.isActive = 'me';
      this.catId = 'profile';
      this.isBrandName='My Profile';
    }else if(App.isActive == 'associate'){
      this.isActive = 'associate';
      this.catId = 'associate';
      this.isBrandName="People's Profile";
    }else if(App.isActive == 'company'){
      this.isActive = 'company';
      this.catId = 'company';
      this.isBrandName='Company Profile';
    }else {
      return;
    }
  }

  ngOnInit() {
    jQuery('#nav').on('click', function (){
      jQuery('.mp-sidebar').toggleClass('openNav');
    });
    jQuery('.mp-sidebar').on('click', function (){
      jQuery('.mp-sidebar').toggleClass('openNav');
    });
    if (screen.width <= 960) {
      this.isClassVisible=false;
    } else if (screen.width >960) {
      this.isClassVisible=true;
    }
    if(App.userId){
      this.ptrEvent=false;
    }else if(this.ptrEvent){
      this.ptrEvent=false;
    }else {
      this.ptrEvent=true;
    }
    var self = this;
    $(window).on('popstate',function () {
      self.routerDeciderFunction();
    })

    //set the subheader value
    this.serv.receivedFilter.subscribe((setProfileValue: string) => {
     this.onClickMainShared(setProfileValue);
  })

  }

  ngOnDestroy(){
    $(window).off('popstate',function () {
    })
  }


  private static _inboxServices : CredaitInboxSerivces;
  public static  get inboxServices() : CredaitInboxSerivces {
    return this._inboxServices;
  }
  public static set inboxServices(v : CredaitInboxSerivces) {
    this._inboxServices = v;
  }

  public updateInboxCount(count: string){
    try{

    let countNum : number;
    countNum = parseInt(count);
    if(countNum >= 0){
      ProfilePageMainComponent.context.inboxCount = count;
    }
    }catch(e){
      ProfilePageMainComponent.context.inboxCount = '0';
    }
  }

  public getCount(){
    var userId;
    var context = ProfilePageMainComponent.context;
    if(App.isActive == 'me' && App.userId){
      userId = App.userId
    }else if(App.isActive == 'associate' && App.currentAssociateId){
      userId = App.currentAssociateId;
    }else if(App.isActive == 'company' && App.currentCompanyId){
      userId = App._currentCompanyId;
    }else{
      context.inboxCount = '0';
      return;
    }
    ProfilePageMainComponent.inboxServices.credaitCount(userId).subscribe(
        (resp:any) => {
          if(resp.inbox){
            //context.inboxCount = resp.inbox.unreadCount || 0;
            App.inboxCount = resp.inbox.unreadCount || 0;
          }
        },
        error => {
          // console.log('This is a error from get count.');
        }
    );
  }

  searchCandidates(){
    // uiSref="app.SearchCandidate"
    App.searchId = '';
    App.searchEditParam = '';
    App.searchResultData = '';
    App.isNewSearch = '';
    // this.state.go('app.SearchCandidate');
     this.router.navigate(['/search'])

  }


  onClickMain(category : string){
    switch (category){
      case 'me':
        this.isActive = 'me';
        App.isActive='me';
        this.router.navigate(['/home'])
        // this.state.go('app.CredaitHome.profilePage');
        this.isDynLink='home';
        this.isBrandName='My Profile';
        this.isShowSideBar=false;
        this.catId="profile";
        this.getCount();
        App.currentAssociateId = '';
        App.currentCompanyId = '';
        if(App.isProfileSetup == 'false'){
          // this.state.go('app.profileSetup');
          this.router.navigate(['/profile-setup'])
        }
        if(App.userId){
          this.ptrEvent=false;
        }else {
          this.ptrEvent=true;
        }
        break;
      case 'associate':
        this.isActive = 'associate';
        App.isActive='associate';
        // this.state.go('app.CredaitHome.associateProfile');
        this.router.navigate(['/home/associate']);
        this.isDynLink='associate';
        this.isBrandName="People's Profile";
        this.isShowSideBar=true;
        this.catId="associate";
        this.getCount();
        App.currentCompanyId = '';
        if(App.currentAssociateId){
          this.ptrEvent=false;
        }else {
          this.ptrEvent=true;
        }
        break;
      case 'company':
        this.isActive = 'company';
        App.isActive='company';
        // this.state.go('app.CredaitHome.CompanyHomeComponent');
        this.router.navigate(['/home/company']);
        this.companyRouteVal='/home/company';
        this.isDynLink='company';
        this.isBrandName='Company Profile';
        this.isShowSideBar=true;
        this.catId="company";
        this.getCount();
        App.currentAssociateId = '';
        if (App.currentCompanyId){
          this.ptrEvent=true;
        }
        break;
    }
  }


  onClickMainShared(category : string){
    switch (category){
      case 'me':
        this.isActive = 'me';
        App.isActive='me';
        this.isBrandName='My Profile';
        this.isShowSideBar=false;
        this.catId="profile";
        this.getCount();
        App.currentAssociateId = '';
        App.currentCompanyId = '';
        if(App.isProfileSetup == 'false'){
          // this.state.go('app.profileSetup');
          this.router.navigate(['/profile-setup'])
        }
        if(App.userId){
          this.ptrEvent=false;
        }else {
          this.ptrEvent=true;
        }
        break;
      case 'associate':
        this.isActive = 'associate';
        App.isActive='associate';
        this.isBrandName="People's Profile";
        this.isShowSideBar=true;
        this.catId="associate";
        this.getCount();
        App.currentCompanyId = '';
        if(App.currentAssociateId){
          this.ptrEvent=false;
        }else {
          this.ptrEvent=true;
        }
        break;
      case 'company':
        this.isActive = 'company';
        App.isActive='company';
        this.isBrandName='Company Profile';
        this.isShowSideBar=true;
        this.catId="company";
        this.getCount();
        App.currentAssociateId = '';
        console.log(App.currentCompanyId)
        if (App.currentCompanyId){
          this.ptrEvent=true;
        }
        break;
    }
  }


}
