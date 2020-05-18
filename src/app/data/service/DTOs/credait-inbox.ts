import {Filter,Range,Value, Name} from './common'


    export class CredaitInboxParam {
        index: number;
        limit: number;
        lstRecvDt: string;
        sortingKey: string;
        sortBy: string;
        osType: string;
        filters:Array<any> =  [];
        userId: string;
    }

    export class CredaitInboxList {
        statusCode: number;
        message: string;
        index: number;
        limit: number;
        total: number;
        lstRecvDt: string;
        sortingKey: string;
        sortBy: string;
        jobList: JobList[];
    }

    export class ToUser {
        id: string;
        name: Name;
    }

    export class FromUser {
        id: string;
        companyName: string;
        name: Name;
    }

    export class JobList {
        type: string;
        id: string;
        cDate: string;
        expiryDate: string;
        status: string;
        uDate: string;
        toUser: ToUser[];
        fromUser: FromUser[];
        read: boolean;
        searchId: string;
        title: string;
        msg: string;
        isJobRequested: boolean;
        detailsShared: any[];
    }

    export class From1 {
        id: string;
        companyName: string;
        userName: string;
    }

    export class Notification {
        type: string;
        id: string;
        cDate: string;
        expiryDate: string;
        status: string;
        uDate: string;
        toUser: ToUser[];
        fromUser: FromUser[];
        read: boolean;
        searchId: string;
        title: string;
        msg: string;
        isJobRequested: boolean;
        detailsShared: any[];
        notInterestedArray: any[];
        spamArray: any[];
    }

    export class inboxDetail {
        statusCode: number;
        message: string;
        notification: Notification;
    }















    
