import {Name,AgeRange,DreamJob,AvailableFlags,Filter,Value,Range} from './common'




export class searchListParam {
    index: number;
    limit: number;
    lstRecvDt: string;
    sortingKey: string;
    sortBy: string;
    osType: string;
    filters:Array<any> =  [];
    type: string;
    id:string;
}



export class SearchListResult {
    statusCode: number;
    message: string;
    index: number;
    limit: number;
    total: number;
    lstRecvDt: string;
    sortingKey: string;
    sortBy: string;
    searchList: SearchList[];
}


export class SearchList {
    id: string;
    expiryDate: string;
    status: string;
    searchName: string;
    availableFlags: AvailableFlags;
    sortBy: string;
    sortResultsBy: string;
    prioritizeBy: string;
    experienceLevel: string;
    searchForId: string;
    ageRange: AgeRange;
    visibility: string;
    searchGender: any[];
    traitMatrix: any[];
    isDream: boolean;
    searchLocation: string;
    dreamJob: DreamJob;
    credentials: Credentials;
    assignedTo: AssignedTo;
    createdBy: CreatedBy;
    cDate: string;
    messagesSentCnt: number;
    contactsSharedCnt: number;
    notInterestedCnt: number;
    notRespondedCnt: number;
    executedBy: ExecutedBy;
}

    export class Credentials {
        industry: any[];
        subIndustry: any[];
        subjectExpertise: any[];
        talents: any[];
        tools: any[];
        spokenLanguages: any[];
    }

    export class AssignedTo {
        id: string;
        name: Name;
    }


    export class CreatedBy {
        id: string;
        name: Name;
    }

    export class ExecutedBy {
        id: string;
        name: Name;
    }



