import { Injectable } from '@angular/core';

import { UserProfile} from './DTOs/profile'

@Injectable({
    providedIn:'root'
})
export class SharedUserProfile
{
    testing : number;
    
    private static _userProfile : UserProfile;
    public static get userProfile() : UserProfile {
        return this._userProfile;
    }

    public static set userProfile(v : UserProfile) {
        this._userProfile = v;
    }
    
}