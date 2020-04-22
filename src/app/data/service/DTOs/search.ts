import {
    Flag, DreamJob, Past, Future, CreatedBy, AvailableFlags, AgeRange, AssignedTo, ExecutedBy, RecruiterDetail,
    Filter, Name, Country
} from './common'

export class RequestContact {
    companyId: string;
    expireDate: string;
    title: string;
    searchId: string;
    message: string;
    osType: string;
}

export class ActiveSearchParam {
    index: number;
    limit: number;
    searchId: string;
    osType: string;
}

export class SearchResultRequest{
    index: number;
    searchToken:string;
    limit: number;
    lstRecvDt: string;
    sortingKey: string;
    sortBy: string;
    osType: string;
    filters: Filter[];
    resultIndex :number;
    resultLimit :number;
    searchData: SearchRequest;
    isNewCreatedSearch: boolean;
    isAnyChangeinOldSearch: boolean;
}

export class SearchRequest {
        id: string;
        expiryDate: string;
        status: string;
        searchName: string;
        searchToken:string;
        availableFlags: AvailableFlags;
        sortBy: any[];
        sortResultsBy: string;
        prioritizeBy: string;
        experienceLevel: string;
        searchForId: string;
        ageRange: AgeRange;
        visibility: string;
        searchGender: any = [];
        traitMatrix: any[];
        isDream: boolean;
        searchLocation: any;
        dreamJob: DreamJob;
        credentials: Past;
        assignedTo: AssignedTo;
        createdBy: CreatedBy;
        cDate: string;
        messagesSentCnt: number;
        contactsSharedCnt: number;
        notInterestedCnt: number;
        notRespondedCnt: number;
        executedBy: ExecutedBy;
        recruiterDetails: RecruiterDetail[];
        constructor(){
            this.availableFlags = new AvailableFlags();
            this.ageRange = new AgeRange();
            this.dreamJob = new DreamJob();
            this.credentials = new Past();
            this.recruiterDetails = [];
            this.traitMatrix = [];
        }
    }


export class SearchResults {
    statusCode: number;
    message: string;
    index: number;
    limit: number;
    total: number;
    lstRecvDt: string;
    sortingKey: string;
    sortBy: string;
    userDetails: UserDetail[];
    searchId: string;
    messageSent: number;
    contactDetailShared: number;
    notInterested: number;
    notResponded: number;
}

    export class UserDetail {
        id: string;
        name: Name;
        mbNo: string;
        cCode: string;
        country: Country;
        location: string;
        cntNo: string;
        dob: string;
        age: number;
        gender: string;
        emailId: string;
        username: string;
        flag: Flag;
        experienceLevel: string;
        experience: number;
        traitMatrix: any[];
        visibility: string;
        dreamJob: DreamJob;
        past: Past;
        future: Future;
        credentialsInPercentage: number;
        traitsInPercentage: number;
        shared: boolean;
        isRequested:boolean;
        tz: string;
        isDreamMatched:boolean;
    }










