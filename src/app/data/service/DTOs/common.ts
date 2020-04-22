export class Mode {
    iOS: string = 'IOS';
    android: string = 'ANDROID';
    web: string = 'WEB';
}

export class Gender {
    male: string = 'MALE';
    female: string = 'FEMALE';
}

export enum CredentialType { 'INDUSTRY', 'SUBINDUSTRY', 'SUBJECTEXPERTISE', 'TALENT', 'TOOLS', 'LANGUAGES', 'TRAITS', 'PSUBJECT', 'PWORK', 'SOCIALISSUES' }

export class AvailabilityType{
    public static immediate: string = 'IMMEDIATE';
    public static available: string = 'AVAIL';
    public static notAvailable: string = 'NOTAVAIL';
}

export class RecruiterType {
    public static manager: string = 'MANAGER';
    public static recruiter: string = 'RECRUITER'
}

export class ProfileVisibilityStatus{
    public static confidential : string = 'CONFIDENTIAL';
    public static public : string = 'PUBLIC'
}

export class Range {
    from: string;
    to: string;
}

export class Value {
    type: string;
    value: string;
}

export class Filter {
    type: string;
    key: string;
    range: Range;
    value: Value[];
}

export class Name {
    firstName: string;
    lastName: string;
}

export class Device {
    mode: string;
    deviceId: string;
    deviceToken: string;
    model: string;
    version: string;
}

export class Country {
    countryId: string;
    name: string;
}

export class Location {
    no: string;
    area: string;
    address1: string;
    address2: string;
    address3: string;
    country: string;
    pinCode: string;
}

export class Flag {
    full: string;
    part: string;
    freelance: string;
    constructor(){
        this.full="";
        this.part ="";
        this.freelance ="";
    }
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
    constructor(){
        this.passionateSubject =[];
        this.passionateWork = [];
        this.socialIssues = [];
    }
}

export class Past {
    industry: any[];
    subIndustry: any[];
    subjectExpertise: any[];
    talents: any[];
    tools: any[];
    spokenLanguages: any[];
    constructor(){
        this.industry = [];
        this.subIndustry =[];
        this.spokenLanguages = [];
        this.talents = [];
        this.tools = [];
        this.spokenLanguages = [];
    }
}

export class Future {
    industry: any[];
    subIndustry: any[];
    subjectExpertise: any[];
    talents: any[];
    tools: any[];
    spokenLanguages: any[];
    constructor(){
        this.industry = [];
        this.subIndustry =[];
        this.spokenLanguages = [];
        this.talents = [];
        this.tools = [];
    }
}

export class CreatedBy {
    id: string;
    name: Name;
}

export class UserDoc {
    id: string;
    name: Name;
}

export class AvailableFlags {
    full: any[];
    part: any[];
    freelance: any[];
}

export class AgeRange {
    from: number;
    to: number;
}
export class AssignedTo {
    id: string;
    name: Name;
}

export class ExecutedBy {
    id: string;
    name: Name;
}
export class RecruiterDetail {
    recruiterId: string;
    status: string;
    isAdmin: boolean;
}