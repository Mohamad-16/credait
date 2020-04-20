import { Constants } from './app.constants'
import  { environment } from '../environments/environment';

export class App{

    private static _authToken : string;

    public static get authToken() : string {
        if(App._authToken){
            return App._authToken;
        }else{
            return App._authToken = localStorage.getItem(Constants.AUTH_KEY);
        }
    }
    public static set authToken(v : string) {
        localStorage.setItem(Constants.AUTH_KEY, v);
        App._authToken = v;
    }

    public  static  get digitsKey(): string{
        return environment.digits;
        // switch (environment.envName)
        // {
        //     case 'Prod':{
        //         return ''
        //         break;
        //     }
        // }
    }

    private static _isProfileSetup : string;

    public static get isProfileSetup() : string {
        if(App._isProfileSetup){
            return App._isProfileSetup;
        }else{
            return App._isProfileSetup = localStorage.getItem(Constants.isProfileSetup);
        }
    }
    public static set isProfileSetup(v : string) {
        localStorage.setItem(Constants.isProfileSetup, v);
        App._isProfileSetup = v;
    }


    private static _userData : string;

    public static get userData() : string {
        if(App._userData){
            return this._userData;
        }else{
            return App._userData = localStorage.getItem(Constants.USER_PROFILE_KEY);
        }
    }
    public static set userData(v : string) {
        localStorage.setItem(Constants.USER_PROFILE_KEY, v);
        this._userData = v;
    }
    
    private static _userId : string;
    public static get userId() : string {
        if(App._userId){
            return this._userId;
        }else{
            return App._userId = localStorage.getItem(Constants.USER_ID_KEY);
        }
    }
    public static set userId(v: string){
        localStorage.setItem(Constants.USER_ID_KEY,v);
        this._userId = v;
    }
    
    private static _currentAssociateId: string;
    public static get currentAssociateId() :string{
        if(App._currentAssociateId){
            return this._currentAssociateId;
        }else {
            return App._currentAssociateId = localStorage.getItem(Constants.CURRENT_ASSOCIATE_ID)
        }
    }
    public static set currentAssociateId(v : string){
        localStorage.setItem(Constants.CURRENT_ASSOCIATE_ID,v);
        this._currentAssociateId = v;
        if(App.onSwitchUser && v){
            App.onSwitchUser();
        }
    }


    private static  _platformType : string;
    public static get platformType() : string {
        return App._platformType;
    }
    public static set platformType(v : string) {
        App._platformType = v;
    }

    public static newAssociateId: string;

    public static isHome : string;


    private static _isNewSearch : string;
    public static get isNewSearch() : string{
        if(App._isNewSearch){
            return App._isNewSearch;
        }else {
            return App._isNewSearch = localStorage.getItem(Constants.IsNewSearchId);
        }
    }
    public static set isNewSearch(v : string){
        localStorage.setItem(Constants.IsNewSearchId,v);
        this._isNewSearch=v;
    }

    public static _currentCompanyId: string;
    public static get currentCompanyId() : string{
        if(App._currentCompanyId){
            return App._currentCompanyId;
        }else {
            return App._currentCompanyId = localStorage.getItem(Constants.COMPANY_ID);
        }
    }
    public static set currentCompanyId(v : string){
        localStorage.setItem(Constants.COMPANY_ID,v);
        this._currentCompanyId = v;
        if(App.onSwitchUser && v){
            App.onSwitchUser();
        }
    }

    private static _SearchResultData : string;
    public static get searchResultData():string{
        if(App._SearchResultData){
            return App._SearchResultData;
        }else {
            return App._SearchResultData = localStorage.getItem(Constants.SEARCH_DATA_FOR_ID);
        }
    }
    public static set searchResultData(v : string){
        localStorage.setItem(Constants.SEARCH_DATA_FOR_ID,v);
        this._SearchResultData=v;
    }

    private static _isRequestSent: string;
    public static get isRequestSent() : string{
        if(App._isRequestSent){
            return App._isRequestSent;
        }else{
            return App._isRequestSent = localStorage.getItem(Constants.IS_REQUEST_SENT);
        }
    }
    public static set isRequestSent(v: string){
        localStorage.setItem(Constants.IS_REQUEST_SENT, v);
        this._isRequestSent = v;
    }

    private static _searchId :string;
    public static get searchId() : string{
        if(App._searchId){
            return App._searchId;
        }else {
            return App._searchId = localStorage.getItem(Constants.SEARCH_ID);
        }
    }
    public static set searchId(v : string){
        localStorage.setItem(Constants.SEARCH_ID,v);
        this._searchId=v;
    }


    private static _selectedUserProfileData :string;

    public static get selectedUserData():string{
        if(App._selectedUserProfileData){
            return App._selectedUserProfileData;
        }else {
            return App._selectedUserProfileData = localStorage.getItem(Constants.SELECTED_USER_PROFILE_ID);
        }
    }

    public static set selectedUserData(v : string){
        localStorage.setItem(Constants.SELECTED_USER_PROFILE_ID,v);
        this._selectedUserProfileData = v;
    }

    private static _searchEditParam :string;

    public static get searchEditParam():string{
        if(App._searchEditParam){
            return App._searchEditParam;
        }else {
            return App._searchEditParam = localStorage.getItem(Constants.searchEditParam);
        }
    }

    public static set searchEditParam(v : string){
        localStorage.setItem(Constants.searchEditParam,v);
        this._searchEditParam = v;
    }

    private static _currentState :string;

    public static get currentState():string{
        if(App._currentState){
            return App._currentState;
        }else {
            return App._currentState = localStorage.getItem(Constants.currentState);
        }
    }

    public static set currentState(v : string){
        localStorage.setItem(Constants.currentState,v);
        this._currentState = v;
    }

    private static _notProfileView :string;

    public static get notProfileView():string{
        if(App._notProfileView){
            return App._notProfileView;
        }else {
            return App._notProfileView = localStorage.getItem(Constants.notProfileView);
        }
    }

    public static set notProfileView(v : string){
        localStorage.setItem(Constants.notProfileView,v);
        this._notProfileView = v;
    }

    private static _isActive :string;

    public static get isActive():string{
        if(App._isActive){
            return App._isActive;
        }else {
            return App._isActive = localStorage.getItem(Constants.isActive);
        }
    }

    public static set isActive(v : string){
        localStorage.setItem(Constants.isActive,v);
        this._isActive = v;
    }

    public static _inboxDetails : string;

    public static get inboxDetails() : string{
        if(App._inboxDetails){
            return App._inboxDetails;
        }else {
            return App._inboxDetails = localStorage.getItem(Constants.inboxDetail);
        }
    }
    public static set inboxDetails(v : string){
        localStorage.setItem(Constants.inboxDetail,v);
        this._inboxDetails=v;
    }

    private static _inboxCount : string;

    public static get inboxCount() : string{
                
        if(App._inboxCount){
            return App._inboxCount;
        }else {
            return App._inboxCount = localStorage.getItem(Constants.inboxCount);
        }
    }
    public static set inboxCount(v : string){
        localStorage.setItem(Constants.inboxCount,v);
        this._inboxCount=v;
        if(App.onInboxCountUpdate)
            App.onInboxCountUpdate(this._inboxCount);
    }

    public static _isCredentials : string;

    public static get isCredential() : string{
        if(App._isCredentials){
            return App._isCredentials;
        }else {
            return App._isCredentials = localStorage.getItem(Constants.isCredential);
        }
    }
    public static set isCredential(v : string){
        localStorage.setItem(Constants.isCredential,v);
        this._isCredentials=v;
    }

    public static _isOTPSigin : string;

    public static get isOTPSignin() : string{
        if(App._isOTPSigin){
            return App._isOTPSigin;
        }else {
            return App._isOTPSigin = localStorage.getItem(Constants.isOTP);
        }
    }
    public static set isOTPSignin(v : string){
        localStorage.setItem(Constants.isOTP,v);
        this._isOTPSigin=v;
    }

    public static _registerData: string;

    public static get registerData(): string{
        if (App._registerData) {
            return App._registerData;
        } else {
            return App._registerData = localStorage.getItem(Constants.registerData);
        }
    }
    public static set registerData(v: string){
        localStorage.setItem(Constants.registerData, v);
        App._registerData = v;
    }

    public static _DynamicLinkId : string;

    public static get DynamicLinkId() : string{
        if(App._DynamicLinkId){
            return App._DynamicLinkId;
        }else {
            return App._DynamicLinkId = localStorage.getItem(Constants.DynamicLinkId);
        }
    }
    public static set DynamicLinkId(v : string){
        localStorage.setItem(Constants.DynamicLinkId,v);
        this._DynamicLinkId=v;
    }

    public static _profileSetupCategory : string;

    public static get ProfileSetupCategory() : string{
        if(App._profileSetupCategory){
            return App._profileSetupCategory;
        }else {
            return App._profileSetupCategory = localStorage.getItem(Constants.profileSetupCategory);
        }
    }
    public static set ProfileSetupCategory(v : string){
        localStorage.setItem(Constants.profileSetupCategory,v);
        this._profileSetupCategory=v;
    }

    public static _isRecruiterCandidate : string;

    public static get isRecruiter() : string{
        if(App._isRecruiterCandidate){
            return App._isRecruiterCandidate;
        }else {
            return App._isRecruiterCandidate = localStorage.getItem(Constants.Recruiter);
        }
    }
    public static set isRecruiter(v : string){
        localStorage.setItem(Constants.Recruiter,v);
        this._isRecruiterCandidate=v;
    }

    public static _isHiringManager : string;

    public static get isHiringManager() : string{
        if(App._isHiringManager){
            return App._isHiringManager;
        }else {
            return App._isHiringManager = localStorage.getItem(Constants.isHiringManager);
        }
    }
    public static set isHiringManager(v : string){
        localStorage.setItem(Constants.isHiringManager,v);
        this._isHiringManager=v;
    }

    public static _isAdmin : string;

    public static get isAdmin() : string{
        if(App._isAdmin){
            return App._isAdmin;
        }else {
            return App._isAdmin = localStorage.getItem(Constants.isAdmin);
        }
    }
    public static set isAdmin(v : string){
        localStorage.setItem(Constants.isAdmin,v);
        this._isAdmin=v;
    }


    public static onSwitchUser: () => void;

    public static onInboxCountUpdate: (count:string) => void;
}