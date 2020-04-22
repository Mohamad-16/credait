import { BaseResponse } from './base-response'
import {Device } from './common'

    export class LoginRequest {
        userName: string;
        password: string;
        device: Device;
        loginType: string;
        osType: string;
    }

    export class LoginResponse extends BaseResponse {
        authorization: string;
    }
