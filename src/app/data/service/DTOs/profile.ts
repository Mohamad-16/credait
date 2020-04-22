import { Device, Name, Country, Flag, TraitMatrix, DreamJob, Past, Future, Location } from './common'
import { User } from './user'

export class UserProfile {// extends User
    mode: string;
    userName: string;
    name: Name;
    mbNo: string;
    cCode: string;
    cntNo: string;
    emailId: string;
    password: string;
    gender: string;
    userAddress1:string;
    userAddress2:string;
    dob: string;
    loginType: string;
    device?: Device;
    tz: string;
    id : string;
    country: Country;
    location: string;
    // dob: string;
    age: number;
    visibility: string;
    flag: Flag;
    experienceLevel: string;
    experience: number;
    traitMatrix: Array<any>;
    dreamJob: DreamJob;
    past: Past;
    future: Future;
    osType: string;
    sameCred: boolean;

    constructor(){
        //super();
        this.country = new Country();
        this.flag = new Flag();
        this.traitMatrix = new Array<any>();
        this.dreamJob = new DreamJob();
        this.past = new Past();
        this.future = new Future();
    }
//This is for only development purpose
    otp: string;
}



