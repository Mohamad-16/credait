 import { Country } from './common'
 
 export class Company {
        id: string;
        googleBusinessLink: string;
        companyName: string;
        industry: Array<string>;
        subIndustry: Array<string>;
        owner: boolean;
        address:string;
        gstnumber:string;
        cCode: string;
        country: Country;
        locations: any[];
        website: string;
        cntNo: string;
        emailId: string;
        noOfEmployee: string;
        landLine: string;
        mbNo: string;
        tz: string;
        isAdmin: boolean;
        tokenTime:any;
    }

    