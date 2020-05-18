import { Injectable } from '@angular/core'
import { environment } from '../environments/environment'

@Injectable({
    providedIn:'root'
})
export class Constants{
    public static baseUrl(): string
    {
        // return 'https://qaapi.credait.net'
        //  http://192.168.31.79:6001
        // return "http://0.0.0.0:8002";
        return 'https://kapi.credait.com'
        // return 'https://api.credait.com'
        // return 'https://api.credait.com'
        // return environment.host; //'http://api.test.credait.tk'
    }
    //Local storage Keys
    public static USER_PROFILE_KEY : string ='Profile';
    public static AUTH_KEY : string = 'authToken';
    public static USER_ID_KEY : string = 'userId';
    public static SEARCH_DATA_FOR_ID : string = 'searchResultData';
    public static SEARCH_ID : string = 'searchId';
    public static SELECTED_USER_PROFILE_ID = 'selectedUserProfileId';
    public static CURRENT_ASSOCIATE_ID = 'currentAssociateID';
    public static IsNewSearchId = 'IsNewSeardId';
    public static COMPANY_ID = 'companyId';
    public static searchEditParam = 'searchEditParam';
    public static isProfileSetup = 'isProfilesetUpCompleted';
    public static currentState = 'currentState';
    public static notProfileView = 'notProfileView';
    public static isActive = 'isActive';
    public static inboxDetail = 'inboxDetails';
    public static inboxCount = 'inboxCount';
    public static isCredential = 'isCredentials';
    public static isOTP = 'isOTP';
    public static registerData = 'registerData';
    public static DynamicLinkId = 'DynamicLinkId';
    public static profileSetupCategory = 'profileSetupCategory';
    public static Recruiter = 'isRecruiter';
    public static isHiringManager= 'isHiringManager';
    public static isAdmin= 'isAdmin';



    // public static
    public static IS_REQUEST_SENT ="isRequestSent";
    public static APP_NAME: string = 'Credait';
    public static OTP_SENT: string = 'OTP send to your mobile number.';
    public static CREDENTIALS_ADD_NEW_CONFIRM_MSG = 'New Field Do you want to add Library';
}
export const snakBarTimeOut = 7000;

export const MESSAGES = {
    //refer all the message in /assets/i18n/en.json
        msg:{
            "ERR1":"Unauthorized access", //unauthorized
            "ERR2":"ERROR.MSG2", //mail mandatory
            "ERR3":"ERROR.MSG3", //valid mail
            "ERR4":"ERROR.MSG4", //password mandatory
            "ERR5":"ERROR.MSG5", //first name
            "ERR6":"ERROR.MSG6", //last name
            "ERR7":"ERROR.MSG7", //mbl no mandatory
            "ERR8":"ERROR.MSG8", //valid mbl no
            "ERR9":"ERROR.MSG9", //dob mandatory
            "ERR10":"ERROR.MSG10", //gender mandatory
            "ERR11":"ERROR.MSG11", //mbl already exits
            "ERR12":"ERROR.MSG12", //valid email/mbl no - login
            "ERR13":"ERROR.MSG13", //otp mandatory
            "ERR14":"ERROR.MSG14", //invalid otp
            "ERR15":"ERROR.MSG15", //choose relationship
            "ERR16":"ERROR.MSG16", //company name mandatory
            "ERR17":"ERROR.MSG17", //industry mandatory
            "ERR18":"ERROR.MSG18", //sub industry mandaotory
            "ERR19":"ERROR.MSG19", //location mandatory
            "ERR21":"ERROR.MSG21", //no of emp mandatory
            "ERR22":"ERROR.MSG22", //file name mandatory
            "ERR24":"ERROR.MSG24", //Reason can't be empty
            "ERR27":"ERROR.MSG27", //Only 25 active searches allowed at a time. Send message to Credait feedback to increase this
            "ERR28":"ERROR.MSG28", //Already this user was refered by you
            "ERR29":"ERROR.MSG29", //Fill Mandatory Proccess Step
            "ERR30":"ERROR.MSG30", //Category is Mandatory
            "ERR31":"ERROR.MSG31", //Subject is Mandatory
            "ERR32":"ERROR.MSG32", //Message is Mandatory
            "ERR33":"ERROR.MSG33", //Name is Mandatory
            "ERR34":"Your contact details have been shared. Good luck.", //Your Details Shared //snack
            "ERR36":"ERROR.MSG36", //Please type your old Password
            "ERR37":"ERROR.MSG37", //Please type your new password
            "ERR38":"ERROR.MSG38", //Please re-type your new password twice for validation
            "ERR39":"ERROR.MSG39", //New password entries do not match
            "ERR40":"ERROR.MSG40", //Already your have added 10 Company. You can't add anymore. Move to paid version
            "ERR41":"ERROR.MSG41", //OTP sent
            "ERR42":"ERROR.MSG42", //Search assigned to recruiter/manager.
            "ERR43":"This company has been blocked", //Company successfully blocked. //snack
            "ERR44":"ERROR.MSG44", //Please check the agreement.
            "ERR45":"This user has been detached", //detach request sent. // snack
            "ERR46":"This user has been deleted", //associate deleted. //snack
            "ERR47":"Unable to complete the action", //unable to complete the action. //snack
            "ERR48":"This company has been deleted", //company deleted. //sanck
            "ERR49":"Please choose a reason for deactivation", //user already exits. //snack
            "ERR50":"ERROR.MSG50", //user already exits. //snack
            "ERR51":"ERROR.MSG51", //password validation
            "ERR52":"ERROR.MSG52", //password 8 len
            "ERR53":"Your report has been sent successfully", //report spam
            "ERR54":"ERROR.MSG54",
            "ERR55":"Your recruiter / hiring manager is assigned successfully" ,
            "ERR56":"Your recruiter / hiring manager is added successfully to the list",
            "ERR57":"This action is not valid",
            "ERR58":"ERROR.MSG58",
            "ERR59":"Please enter valid mobile number",
            "ERR60": "Invalid OTP or mobile number",
            "ERR61":"Unable to send OTP. Please try again.",


            "ALERT1":"This email ID is already registered",
            "ALERT2":"This mobile number is not registered in Credait. Please register",
            "ALERT3":"Your mobile number and password did not match. Use 'Forgot Password' to reset your password", //valid password
            "ALERT4":"Please enter the OTP received on your mobile",
            "ALERT5":"You can add only 5 associates linked with your mobile number. Beyond this, include your associate's own mobile number.",
            "ALERT6":"Can't register more than 3 Companies without their own mobile numbers",
            "ALERT7":"Can't register more than 10 Associates.",
            "ALERT8":"Can't register more than 10 Companies",
            "ALERT9":"Can't register more than 10 Recruiters",
            "ALERT10":"Internal server error",
            "ALERT11":"Please specify recruiter's role",
            "ALERT12":"This Mobile number already exists. Please verify using forgot password",
            "ALERT13":"This Email ID is already registered.",
            "ALERT14":"This mobile number is not verified.",
            "ALERT15":"This Email ID is Not Verified",
            "ALERT17":"The credential you added is subjected to review.",
            "ALERT19":"Before detaching the associate, please add their mobile number",
            "ALERT20": "Experience level must be selected.",
            "ALERT21":"Your account has been deleted by admin",
            "ALERT22":"You have been blocked by admin",
            "ALERT23":"This credential is already added",
            "ALERT24":"This mobile number already registered. Use 'Forgot Password' to reclaim it.",
            "ALERT25":"Only 25 active searches allowed at a time. Please delete older active searches to continue.",
            "ALERT26":"This person is already added as a recruiter / hiring manager for this company",
            "ALERT27":"Please enter Mobile Number and password",
            "ALERT28":"Please enter Mobile Number",
            "ALERT29":"Please enter password",
            "ALERT30":"This mobile number already registered. Use 'Forgot Password' to reclaim it.",
            "ALERT31":"Thanks for your feedback. We will get back to you!",
            "ALERT32":"Fill atleast two fields",
            "ALERT33":"This search is successfully saved as draft",
            "ALERT34":"This company as been unblocked",
            "ALERT35":"Caps Lock is on",
            "ALERT36":"Caps lock is off",
            "ALERT37":"Your password has been changed",
            "ALERT38":"Please Enter Purchase Token",
            "ALERT39":"Please Enter All Fields",
            "ALERT40":"Your Billing Address Added successfully",
            "ALERT41":"Your Billing Address Not Added"
        }
};