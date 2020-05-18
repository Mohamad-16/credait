import {Name,Country, Flag, DreamJob, TraitMatrix, Past, Future, CreatedBy} from './common'

export class Associate {
    id:string;
    name: Name;
    mbNo: string;
    cCode: string;
    cntNo: string;
    dob: string;
    emailId: string;
    gender: string;
    group: string;
    relation: string;
    displayName: string;

    constructor(){
        this.name = new Name();
    }
}

export class AssociateProfile {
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
    flag: Flag;
    visibility: string;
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
    sameCred: boolean;
}

export class DetachRequest {
    mbNo: string;
    cCode: string;
    cntNo: string;
    emailId: string;
}