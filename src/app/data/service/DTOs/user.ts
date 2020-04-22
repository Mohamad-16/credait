import {Name , Device, Value,Range} from './common'

export class User {
    mode: string;
    userName: string;
    name: Name;
    mbNo: string;
    cCode: string;
    cntNo: string;
    emailId: string;
    password: string;
    gender: string;
    dob: string;
    loginType: string;
    device?: Device;
    tz: string;

    constructor() {
        this.name = new Name();
        this.device = new Device();
    }
}



export class CreatedBy {
    id: string;
    name: Name;
}

export class Country {
    countryId: string;
    name: string;
}

// export class Location {
//     no: string;
//     area: string;
//     address1: string;
//     address2: string;
//     address3: string;
//     country: string;
//     pinCode: string;
// }

export class Flag {
    full: string;
    part: string;
    freelance: string;
}

export class TraitMatrix {
    rank: number;
    traitName: string;
    traitId: string;
}

export class DreamJob {
    passionateSubject: any[];
    passionateWork: any[];
    socialIssues: any[];
}

export class Past {
    industry: any[];
    subIndustry: any[];
    subjectExpertise: any[];
    talents: any[];
    tools: any[];
    spokenLanguages: any[];
}

export class Future {
    industry: any[];
    subIndustry: any[];
    subjectExpertise: any[];
    talents: any[];
    tools: any[];
    spokenLanguages: any[];
}

export class UserDetail {
    id: string;
    createdBy: CreatedBy;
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
    userPassword: string;
    visibility: string;
    flag: Flag;
    experienceLevel: string;
    experience: number;
    traitMatrix: TraitMatrix[];
    dreamJob: DreamJob;
    past: Past;
    future: Future;
    credentialsInPercentage: number;
    traitsInPercentage: number;
    blockedCompanies: any[];
    otp: string;
    isVerified: boolean;
    isEmailVerified: boolean;
    deactivatedReason: string;
    deactivatedTime: string;
    tz: string;
}

export class RegisterResponse {
    statusCode: number;
    message: string;
    user: UserDetail;
}


    export class Filter {
        type: string;
        key: string;
        range: Range;
        value: Value[];
    }

    export class blockCompanyListParam {
        index: number;
        limit: number;
        lstRecvDt: string;
        sortingKey: string;
        sortBy: string;
        osType: string;
        filters: Filter[];
        userId: string;
    }

    export class CompanyList {
        id: string;
        companyName: string;
        name: Name;
    }

    export class blockListCompany {
        statusCode: number;
        message: string;
        index: number;
        limit: number;
        total: number;
        lstRecvDt: string;
        sortingKey: string;
        sortBy: string;
        companyList: CompanyList[];
    }









